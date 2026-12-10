'use client';

import Image from 'next/image';
import { useState } from 'react';
import { continents } from './data';
import { Rail } from './Rail';
import s from './International.module.scss';

/** Continent photos with the name on them; tapping one highlights it. */
export function ContinentCards() {
  const [active, setActive] = useState(0);

  return (
    <Rail className={s.continents} label="continent" stagger>
      {continents.map((c, i) => (
        <li key={c.n}>
          <button type="button" aria-pressed={i === active} className={i === active ? s.on : ''} onClick={() => setActive(i)}>
            <Image src={`/images/international/${c.img}.webp`} alt={`Online learner from ${c.n}`} fill sizes="(max-width: 760px) 80vw, (max-width: 1200px) 33vw, 20vw" />
            <span className={s.contFlag} aria-hidden="true">
              {c.e}
            </span>
            <span className={s.contTxt}>
              <small>Learners from</small>
              <b>{c.n}</b>
              <span className={s.contEx}>{c.ex}</span>
            </span>
          </button>
        </li>
      ))}
    </Rail>
  );
}
