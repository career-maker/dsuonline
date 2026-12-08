'use client';

import { useEffect } from 'react';

const SRC = 'https://nq9rxwz9dw.in6.widgets.nopaperforms.com/vemwgts.js';

/** NoPaperForms lead-form widget (code supplied by the client). The vendor script fills every .npf_wgts div it finds on load. */
export function NpfWidget() {
  useEffect(() => {
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.async = true;
    s.src = SRC;
    document.body.appendChild(s);
    return () => {
      s.remove();
    };
  }, []);
  return <div className="npf_wgts" data-height="400px" data-w="ebe102b81013e2f83e717127f8908b2b" />;
}
