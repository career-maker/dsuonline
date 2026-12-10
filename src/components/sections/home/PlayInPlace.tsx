'use client';

import { useState } from 'react';
import { PlayIcon } from '@/components/ui/icons';
import s from './About.module.scss';

const VIDEO_ID = '3SehRLST_Uo';

/** The ring play button on the About video tile: plays the brand video right inside the tile (no new tab). */
export function PlayInPlace() {
  const [on, setOn] = useState(false);
  if (on)
    return (
      <iframe
        className={s.player}
        src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
        title="DSU Online brand video"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  return (
    <button type="button" className={s.play} onClick={() => setOn(true)} aria-label="Explore DSU - play the brand video">
      <svg className={s.ring} viewBox="0 0 118 118" aria-hidden="true">
        <defs>
          <path id="ring" d="M25.9 76.6A37.5 37.5 0 1 1 57.7 96.5" />
        </defs>
        {/* wording (incl. "EXLPORE") as in the approved design */}
        <text>
          <textPath href="#ring" textLength="171" lengthAdjust="spacing">
            UNIVERSITY EXLPORE DSU
          </textPath>
        </text>
      </svg>
      <span>
        <PlayIcon />
      </span>
    </button>
  );
}
