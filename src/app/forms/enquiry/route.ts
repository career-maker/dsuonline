// POST /forms/enquiry (not under /api: live nginx proxies /api/* to Strapi): emails the admissions team and sends the applicant a thank-you mail (src/lib/mailer.ts).
import { mailConfigured, sendEnquiryMails, type Enquiry } from '@/lib/mailer';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : '');

// ponytail: in-memory per-IP limit (single PM2 process); move to a shared store if the app is scaled out.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const LIMIT = 5;
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  if (!mailConfigured()) return Response.json({ error: 'Enquiry mail is not configured.' }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const e: Enquiry = {
    name: clean(body.name, 100),
    email: clean(body.email, 150),
    phone: clean(body.phone, 20),
    programme: clean(body.programme, 40),
    state: clean(body.state, 60),
    city: clean(body.city, 80),
    message: typeof body.message === 'string' ? body.message.trim().slice(0, 600) : '',
    source: clean(body.source, 200),
  };
  if (e.name.length < 2 || !/\p{L}/u.test(e.name) || !EMAIL.test(e.email) || !/^\+?\d{6,16}$/.test(e.phone))
    return Response.json({ error: 'Please check your name, email and mobile number.' }, { status: 400 });

  // last X-Forwarded-For hop is the one nginx appended (earlier hops are client-controlled)
  const ip = req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() || 'unknown';
  if (limited(ip)) return Response.json({ error: 'Too many enquiries. Please try again later.' }, { status: 429 });

  try {
    await sendEnquiryMails(e);
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[enquiry] admin mail failed:', (err as Error).message);
    return Response.json({ error: 'Could not send your enquiry.' }, { status: 502 });
  }
}
