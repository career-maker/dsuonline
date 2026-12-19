'use client';

import { useEffect } from 'react';

/** Only outbound links open in a new tab (client request, sheet #64); links within this site stay in the same tab. */
function mark(a: HTMLAnchorElement) {
  if (a.target || a.hasAttribute('download')) return;
  let u: URL;
  try {
    u = new URL(a.href, location.href);
  } catch {
    return;
  }
  if (!/^https?:$/.test(u.protocol) || u.origin === location.origin) return; // mailto/tel and internal links stay as they are
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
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
