'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { facultyProfiles, profileKey } from '@/data/faculty-profiles';
import { titleName } from '@/lib/names';
import s from './FacultyProfile.module.scss';

export type FacultyInfo = { name: string; role?: string; creds?: string; src?: string; programme?: string };

function initials(name: string) {
  return name
    .replace(/^(dr|prof)\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

/** "View Profile >" link that opens a profile popup (photo, role, programme, qualifications, profile text when we have it). */
export function FacultyProfileLink({ f, tabIndex }: { f: FacultyInfo; tabIndex?: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const name = titleName(f.name);
  const extra = facultyProfiles[profileKey(f.name)];
  const programme = f.programme ?? extra?.programme;
  const photo = extra?.photo ?? f.src; // big, sharp portrait for the popup; falls back to the card photo
  const quals = (f.creds ?? '').split(/,(?![^(]*\))/).map((x) => x.trim()).filter(Boolean);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', key);
    const o = opener.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', key);
      o?.focus();
    };
  }, [open]);

  return (
    <>
      <button type="button" className={s.link} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`View profile: ${name}`} tabIndex={tabIndex} ref={opener}>
        View Profile &gt;
      </button>
      {open &&
        createPortal(
          <div className={s.overlay} onClick={() => setOpen(false)} data-lenis-prevent>
            <div className={s.dialog} role="dialog" aria-modal="true" aria-labelledby={id} onClick={(e) => e.stopPropagation()}>
              <button type="button" className={s.close} onClick={() => setOpen(false)} aria-label="Close profile" ref={closeRef}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className={s.photo}>
                {photo ? <Image src={photo} alt={name} fill quality={92} sizes="(max-width: 700px) 100vw, 640px" className={s.img} /> : <span className={s.initials}>{initials(f.name)}</span>}
              </div>
              <div className={s.body}>
                {programme && <p className={s.tag}>{programme} faculty</p>}
                <h2 id={id}>{name}</h2>
                {f.role && <p className={s.role}>{f.role}</p>}
                {quals.length > 0 && (
                  <>
                    <h3>Qualifications</h3>
                    <ul className={s.quals}>
                      {quals.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                  </>
                )}
                {extra && (
                  <>
                    <h3>Profile</h3>
                    {extra.paragraphs.map((p) => (
                      <p key={p} className={s.text}>
                        {p}
                      </p>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
