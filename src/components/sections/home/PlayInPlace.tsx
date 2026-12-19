'use client';

import { useState } from 'react';
import { PlayIcon } from '@/components/ui/icons';
import s from './About.module.scss';

const VIDEO_SRC = '/videos/dsu-online.mp4';

/** The ring play button on the About video tile: plays the brand video right inside the tile (no new tab). */
export function PlayInPlace() {
  const [on, setOn] = useState(false);
  if (on) return <video className={s.player} src={VIDEO_SRC} title="DSU Online brand video" controls autoPlay playsInline />;
  return (
    <button type="button" className={s.play} onClick={() => setOn(true)} aria-label="Explore DSU - play the brand video">
      <svg className={s.ring} viewBox="0 0 118 118" aria-hidden="true">
        <defs>
          <path id="ring" d="M25.9 76.6A37.5 37.5 0 1 1 57.7 96.5" />
        </defs>
        {/* wording as in the approved design; "EXPLORE" spelling corrected (client sheet #52) */}
        <text>
          <textPath href="#ring" textLength="171" lengthAdjust="spacing">
            UNIVERSITY EXPLORE DSU
          </textPath>
        </text>
      </svg>
      <span>
        <PlayIcon />
      </span>
    </button>
  );
}
