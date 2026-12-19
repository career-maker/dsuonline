import { NextResponse, type NextRequest } from 'next/server';
import { legacyRedirects } from '@/data/redirects';

const map = new Map(legacyRedirects);

/** 301 for old live-site URLs (exact, case-sensitive path match; query string kept). */
export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  // any URL with an underscore or a capital letter -> hyphens, lower case (301); %XX escapes keep their case
  const norm = path.replace(/_/g, '-').replace(/%[0-9A-F]{2}|[A-Z]/g, (m) => (m.length > 1 ? m : m.toLowerCase()));
  const to = map.get(path) ?? (norm !== path ? norm : undefined);
  if (!to) return NextResponse.next();
  const url = req.nextUrl.clone(); // host/scheme from the proxy headers nginx forwards
  url.pathname = to;
  return NextResponse.redirect(url, 301);
}

export const config = { matcher: '/((?!_next/|images/|content/|icons/|flags/|docs/|favicon|forms/).*)' };
