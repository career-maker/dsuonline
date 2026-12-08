'use client';

import { useEffect } from 'react';
import s from './NpfWidget.module.scss';

const SRC = 'https://nq9rxwz9dw.in6.widgets.nopaperforms.com/vemwgts.js';
const REFER_WIDGET = 'ebe102b81013e2f83e717127f8908b2b';

/** NoPaperForms lead-form widget (code supplied by the client). The vendor script fills every .npf_wgts div it finds on load. */
export function NpfWidget({ widgetId = REFER_WIDGET, height = '400px', card }: { widgetId?: string; height?: string; card?: boolean }) {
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
  // "loading" text sits behind the vendor iframe (which paints white once loaded)
  const box = (
    <div className={s.holder} style={{ minHeight: height }}>
      <div className="npf_wgts" data-height={height} data-w={widgetId} />
    </div>
  );
  return card ? <div className={s.card}>{box}</div> : box;
}
