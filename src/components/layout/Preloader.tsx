'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import s from './Preloader.module.scss';

/** Route changes: blue panel sweep. (The first-load logo overlay was removed: it held back the first paint.) */
export function Preloader() {
  const pathname = usePathname();
  const [sweep, setSweep] = useState(0);
  const [prev, setPrev] = useState(pathname);

  if (prev !== pathname) {
    setPrev(pathname);
    setSweep((n) => n + 1);
  }

  return (
    <>
      {sweep > 0 && <div key={sweep} className={s.sweep} />}
    </>
  );
}
