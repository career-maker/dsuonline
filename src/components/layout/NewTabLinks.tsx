'use client';

import { useEffect } from 'react';

/** Every internal link opens in a new tab (client request). Same-page anchors, mailto/tel and download links are left alone. */
function mark(a: HTMLAnchorElement) {
  if (a.target || a.hasAttribute('download')) return;
  const raw = a.getAttribute('href');
  if (!raw || raw.startsWith('#') || /^(mailto|tel|sms|javascript):/i.test(raw)) return;
  let u: URL;
  try {
    u = new URL(a.href, location.href);
  } catch {
    return;
  }
  if (u.origin !== location.origin) return; // external links already carry their own target
  if (u.pathname === location.pathname && u.hash) return; // jump within this page
  a.target = '_blank';
  a.rel = 'noopener';
}

export function NewTabLinks() {
  useEffect(() => {
    const all = (root: ParentNode) => root.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(mark);
    all(document);
    const mo = new MutationObserver((list) => {
      for (const m of list) {
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLAnchorElement) mark(n);
          else if (n instanceof HTMLElement) all(n);
        });
        if (m.type === 'attributes' && m.target instanceof HTMLAnchorElement) mark(m.target);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    return () => mo.disconnect();
  }, []);
  return null;
}
