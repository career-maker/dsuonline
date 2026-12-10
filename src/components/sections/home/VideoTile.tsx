'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PlayIcon } from '@/components/ui/icons';
import s from './Learning.module.scss';

/** Poster tile that swaps to a video player and starts playing (muted, as browsers require) once it scrolls into view. */
export function VideoTile({ src, title, children }: { src: string; title: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && e.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = on || manual;
  
  return (
    <div ref={box} className={s.videoBox}>
      {children}
      {playing ? (
        <video className={s.player} src={src} title={title} controls autoPlay muted loop playsInline preload="metadata" />
      ) : (
        <button type="button" className={s.play} onClick={() => setManual(true)} aria-label={`Play video: ${title}`}>
          <PlayIcon />
        </button>
      )}
    </div>
  );
}
