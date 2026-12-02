// Server-only: enquiry emails over SMTP (Google Workspace). Credentials come from env vars set on the server
// (.env.local there, never committed): SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_ADMIN_TO,
// optional ENQUIRY_ADMIN_CC (comma-separated addresses copied on the admin mail only, never on the applicant's mail),
// optional ENQUIRY_ADMIN_BCC (same, hidden recipients).
import path from 'node:path';
import nodemailer, { type Transporter } from 'nodemailer';
import { programs } from '@/data/programs';
import { site } from '@/data/site';

export type Enquiry = { name: string; email: string; phone: string; programme: string; state: string; city: string; message: string; source: string };

export const mailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS && process.env.ENQUIRY_ADMIN_TO);

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const programmeLabel = (code: string) => {
  const p = programs.find((x) => x.code === code);
  if (p) return `Online ${p.name} (${p.fullName})`;
  return code === 'unsure' ? 'Not sure yet' : code === 'referral' ? 'Referral' : code;
};

const NAVY = '#0B1F4D';
const BLUE = '#1D5BD8';
const FONT = "font-family:Arial,Helvetica,sans-serif;";

/** Table-based layout + inline styles: the only thing Outlook/Gmail render reliably. */
function layout(title: string, body: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#F2F4F8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2F4F8;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border:1px solid #E1E5EE;">
<tr><td style="padding:28px 32px 22px;border-bottom:3px solid ${BLUE};"><img src="cid:dsu-logo" width="240" alt="${esc(site.name)}" style="display:block;width:240px;max-width:100%;height:auto;border:0;"></td></tr>
<tr><td style="padding:32px;${FONT}font-size:15px;line-height:1.6;color:#2B3445;">${body}</td></tr>
<tr><td style="padding:20px 32px;background:${NAVY};${FONT}font-size:12px;line-height:1.6;color:#C9D3E8;">
<strong style="color:#FFFFFF;">${esc(site.name)}</strong><br>${esc(site.address)}<br>
Admissions: ${esc(site.admissionsPhone)} &nbsp;|&nbsp; <a href="mailto:${site.admissionsEmail}" style="color:#FFFFFF;text-decoration:none;">${site.admissionsEmail}</a>
</td></tr></table>
<p style="${FONT}font-size:11px;color:#8A93A6;margin:14px 0 0;">This is an automated message. Please do not reply to this email.</p>
</td></tr></table></body></html>`;
}

const row = (k: string, v: string) =>
  v
    ? `<tr><td style="padding:10px 12px;border-bottom:1px solid #E9ECF2;width:150px;color:#6B7486;font-size:13px;vertical-align:top;">${k}</td><td style="padding:10px 12px;border-bottom:1px solid #E9ECF2;color:${NAVY};font-size:14px;">${esc(v)}</td></tr>`
    : '';

export function adminMail(e: Enquiry, at: Date) {
  const when = at.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
  const html = layout(
    'New enquiry',
    `<h1 style="margin:0 0 6px;font-size:20px;color:${NAVY};">New enquiry received</h1>
<p style="margin:0 0 22px;color:#6B7486;font-size:13px;">${esc(when)} IST</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${FONT}border-top:1px solid #E9ECF2;">
${row('Name', e.name)}${row('Email', e.email)}${row('Mobile', e.phone)}${row('Programme', programmeLabel(e.programme))}${row('State', e.state)}${row('City / Country', e.city)}${row('Message', e.message)}${row('Submitted from', e.source)}
</table>
<p style="margin:22px 0 0;font-size:13px;color:#6B7486;">Reply to this email to respond to the applicant directly.</p>`,
  );
  const text = [`New enquiry received (${when} IST)`, `Name: ${e.name}`, `Email: ${e.email}`, `Mobile: ${e.phone}`, `Programme: ${programmeLabel(e.programme)}`, e.state && `State: ${e.state}`, e.city && `City / Country: ${e.city}`, e.message && `Message: ${e.message}`, `Submitted from: ${e.source}`]
    .filter(Boolean)
    .join('\n');
  return { subject: `New enquiry: ${e.name} - ${programmeLabel(e.programme)}`, html, text };
}

export function userMail(e: Enquiry) {
  const first = e.name.split(/\s+/)[0];
  const html = layout(
    'Thank you for your enquiry',
    `<p style="margin:0 0 16px;">Dear ${esc(first)},</p>
<p style="margin:0 0 16px;">Thank you for your interest in ${esc(site.name)}. We have received your enquiry${e.programme && e.programme !== 'unsure' && e.programme !== 'referral' ? ` for <strong style="color:${NAVY};">${esc(programmeLabel(e.programme))}</strong>` : ''}, and an admissions counsellor will contact you shortly.</p>
<p style="margin:0 0 24px;">If you would like to speak to us sooner, call ${esc(site.admissionsPhone)} or write to <a href="mailto:${site.admissionsEmail}" style="color:${BLUE};">${site.admissionsEmail}</a>.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${BLUE};"><a href="${site.apply}" style="display:inline-block;padding:12px 26px;${FONT}font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">Apply Now</a></td></tr></table>
<p style="margin:28px 0 0;">Regards,<br><strong style="color:${NAVY};">Admissions Team</strong><br>${esc(site.name)}</p>`,
  );
  const text = `Dear ${first},\n\nThank you for your interest in ${site.name}. We have received your enquiry and an admissions counsellor will contact you shortly.\n\nCall ${site.admissionsPhone} or write to ${site.admissionsEmail}.\nApply: ${site.apply}\n\nRegards,\nAdmissions Team\n${site.name}`;
  return { subject: `Thank you for your enquiry | ${site.name}`, html, text };
}

let transport: Transporter | undefined;
const getTransport = () =>
  (transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  }));

const logo = () => ({ filename: 'logo.png', path: path.join(process.cwd(), 'public/images/brand/logo-dark.png'), cid: 'dsu-logo' });

/** Admin mail must succeed; the thank-you mail is best-effort (a bad user address must not lose the lead). */
export async function sendEnquiryMails(e: Enquiry) {
  const t = getTransport();
  const from = { name: 'DSU Online', address: process.env.SMTP_USER! };
  const admin = adminMail(e, new Date());
  await t.sendMail({ from, to: process.env.ENQUIRY_ADMIN_TO, cc: process.env.ENQUIRY_ADMIN_CC || undefined, bcc: process.env.ENQUIRY_ADMIN_BCC || undefined, replyTo: { name: e.name, address: e.email }, ...admin, attachments: [logo()] });
  const user = userMail(e);
  await t.sendMail({ from, to: { name: e.name, address: e.email }, ...user, attachments: [logo()] }).catch((err: Error) => console.error('[enquiry] thank-you mail failed:', err?.message));
}
