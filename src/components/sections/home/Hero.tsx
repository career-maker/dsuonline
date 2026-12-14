'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { heroSlides } from '@/data/home';
import s from './Hero.module.scss';

// object-position that reproduces the design's crop of each slide
const slidePos = ['75% 25%', '75% 25%'] as const;
const slideSize = [
  [1920, 970],
  [1920, 970],
] as const;

// Hero photos are plain pre-sized static files (public/images/hero/sized, made from the originals):
// Cloudflare caches them at the edge, unlike /_next/image responses (Vary: Accept), so the LCP image arrives fast.
const sized = (src: string, widths: readonly number[]) =>
  widths.map((w) => `${src.replace('/images/hero/', '/images/hero/sized/').replace(/\.webp$/, '')}-${w}.webp ${w}w`).join(', ');
const pics = heroSlides.map((sl) => ({ d: sized(sl.desktop, [1280, 1920]), m: sized(sl.mobile, [480, 828]), src: sized(sl.desktop, [1920]).split(' ')[0] }));

export function Hero() {
  const [active, setActive] = useState(0);
  const go = (d: number) => setActive((i) => (i + d + heroSlides.length) % heroSlides.length);
  // later slides are only requested after the page has loaded, so they never compete with the first one (LCP)
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const on = () => setLoaded(true);
    if (document.readyState === 'complete') on();
    else window.addEventListener('load', on, { once: true });
    return () => window.removeEventListener('load', on);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
    <section className={s.hero} aria-roledescription="carousel" aria-label="Featured">
      {/* LCP: the first slide is requested at the top of the document instead of after CSS + JS */}
      <link rel="preload" as="image" media="(min-width: 760px)" imageSrcSet={pics[0].d} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" media="(max-width: 759.98px)" imageSrcSet={pics[0].m} imageSizes="100vw" fetchPriority="high" />
      {heroSlides.map((slide, i) => {
        return (
          <div key={slide.desktop} className={`${s.bg} ${i === active ? s.bgOn : ''}`} aria-hidden={i !== active}>
            {(i === 0 || loaded || i === active) && <picture>
              <source media="(max-width: 759.98px)" srcSet={pics[i].m} sizes="100vw" />
              <img src={pics[i].src} srcSet={pics[i].d} sizes="100vw" width={slideSize[i][0]} height={slideSize[i][1]} decoding="async" alt="" fetchPriority={i === 0 ? 'high' : 'low'} loading={i === 0 ? 'eager' : 'lazy'} className={i ? s.slide1 : s.slide0} style={{ objectPosition: slidePos[i] }} />
            </picture>}
          </div>
        );
      })}
      <div className={s.shade} />

      <div className={s.dotsNav} role="group" aria-label="Choose slide">
        {heroSlides.map((_, i) => (
          <button key={i} type="button" className={i === active ? s.dotOn : undefined} onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} aria-current={i === active} />
        ))}
      </div>
      <button type="button" className={`${s.arrow} ${s.prev}`} onClick={() => go(-1)} aria-label="Previous slide">
        <Image src="/icons/arrow-l-white.png" alt="" width={23} height={40} />
      </button>
      <button type="button" className={`${s.arrow} ${s.next}`} onClick={() => go(1)} aria-label="Next slide">
        <Image src="/icons/arrow-r-white.png" alt="" width={23} height={40} />
      </button>

      <div className={s.layout}>
      <div className={s.copy}>
        <div key={`b${active}`} className={s.badges}>
          <Image className={s.naac} src="/images/brand/naac.webp" alt="NAAC A+ grade accredited" width={294} height={100} />
          <i aria-hidden="true" />
          <Image className={s.ugc} src="/images/brand/ugc.webp" alt="UGC-Entitled" width={202} height={103} />
          <i aria-hidden="true" />
          <Image className={s.legacy} src="/images/brand/legacy.webp" alt="7 decades legacy in education and healthcare" width={116} height={103} />
        </div>
        {/* re-keyed on every slide change so the headline re-plays its word-by-word rise */}
        <h1 key={`t${active}`} className={s.title} aria-label="Your Degree. Your Pace. Your Future.">
          {[['Your', 'Degree.', 'Your', 'Pace.'], ['Your', 'Future.']].map((line, li) => (
            <span key={li} className={s.line} aria-hidden="true">
              {line.map((w, wi) => (
                <span key={wi} className={s.tw}>
                  <span className={s.twi} style={{ '--i': li * 4 + wi } as React.CSSProperties}>
                    {w}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p key={`p${active}`} className={s.sub}>
          Pursue a UGC-Entitled online program from Dayananda Sagar{' '}
          <br />
          University with the freedom to learn anytime, anywhere.
        </p>
        <div className={s.ctas}>
          <ArrowLink href="#programs" variant="dark">
            Explore Programs
          </ArrowLink>
        </div>
      </div>

      </div>
    </section>
    </>
  );
}
