'use client';

import { useCallback, useEffect, useId, useRef } from 'react';
import { NpfWidget } from '@/components/inner/NpfWidget';
import { CloseIcon } from '@/components/ui/icons';
import { site } from '@/data/site';
import s from './EnquiryModal.module.scss';

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]';
/** Popup lead form: the client's NoPaperForms widget (leads go straight to their CRM) inside our own dialog frame. */
const POPUP_WIDGET = 'c2332d6473e0104634bb579dff0b794c';

export function EnquiryModal({ onClose, widgetId = POPUP_WIDGET, heading, blurb }: { onClose: () => void; initialProgramme?: string; widgetId?: string; heading?: string; blurb?: string }) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => onClose(), [onClose]);

  // focus management, Escape, focus trap, scroll lock (Lenis is told to ignore wheel events over the modal)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`; // no layout jump when the scrollbar disappears
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      previous?.focus?.();
    };
  }, [close]);

  return (
    <div className={s.backdrop} data-lenis-prevent onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div ref={dialogRef} tabIndex={-1} data-lenis-prevent className={s.dialog} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button type="button" className={s.close} onClick={close} aria-label="Close enquiry form">
          <CloseIcon />
        </button>

        <aside className={s.aside}>
          <h2 id={titleId}>
            {heading ?? (
              <>
                Admissions Open <br />
                for 2027
              </>
            )}
          </h2>
          <p>{blurb ?? 'Tell us which programme you are considering and how to reach you.'}</p>
          <ul className={s.reach}>
            <li>
              <span>Call</span>
              <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${site.admissionsEmail}`}>{site.admissionsEmail}</a>
            </li>
          </ul>
        </aside>

        <div className={s.pane}>
          <NpfWidget widgetId={widgetId} height={heading ? '300px' : '400px'} />
        </div>
      </div>
    </div>
  );
}
