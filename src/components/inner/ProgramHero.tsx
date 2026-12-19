import Image from 'next/image';
import { heroSlides } from '@/data/home';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Counter } from '@/components/ui/Counter';
import { site } from '@/data/site';
import { BrochureButton } from '@/components/ui/BrochureButton';
import Link from 'next/link';
import { HeroBadges } from './InnerPage';
import s from './ProgramHero.module.scss';

export type ProgramHeroProps = {
  eyebrow: string;
  /** programme code (mba, mca ...): picks the brochure PDF */
  code?: string;
  /** two plain lines, then "Grow with <name>" and the closing line */
  lines: [string, string];
  name: string;
  closing: string;
  desc?: string;
  /** highlighted line under the description */
  pill?: { text: string };
  stats: { value: number; label: string; note: string }[];
  glance: { title: string; tiles: { value: string; label: string }[] };
  curriculumHref?: string;
  /** photo kept on the right (desktop crop / phone crop); falls back to a home hero slide */
  bgSrc?: string;
  bgMobileSrc?: string;
  bgIndex?: number;
  /** words before the bold name in the second headline line */
  grow?: string;
  /** specialization pages: reversed gradient, no photo, yellow accent text */
  reverse?: boolean;
  crumbs?: { label: string; href?: string }[];
  /** NAAC / UGC / 7 decades logos under the breadcrumb (the five programme pages) */
  badges?: boolean;
};

/** One hero for every programme page: all text comes from props so the CMS can drive it. Nothing on the right. */
export function ProgramHero({ eyebrow, lines, name, closing, desc, pill, stats, glance, bgSrc, bgMobileSrc, bgIndex = 0, grow = 'Grow with', reverse, code, crumbs, badges }: ProgramHeroProps) {
  const slide = heroSlides[bgIndex % heroSlides.length];
  const head = (
    <>
      {crumbs && (
        <nav aria-label="Breadcrumb" className={s.crumbs}>
          <ol>
            {crumbs.map((c, i) => (
              <li key={c.label}>
                {c.href && i < crumbs.length - 1 ? (
                  <Link prefetch={false} href={c.href}>
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {badges && <HeroBadges className={s.badges} />}
      <p className={s.eyebrow}>{eyebrow}</p>
      <h1>
        {grow === '' ? (
          <span>
            {lines[0]} {lines[1]} - <b>{name}</b>
          </span>
        ) : (
          <>
            <span>
              {lines[0]} {lines[1]}
            </span>
            <span>
              {grow} <b>{name}</b> {closing && <b className={s.closing}>{closing}</b>}
            </span>
          </>
        )}
      </h1>
      {desc && <p className={s.desc}>{desc}</p>}
      {pill && <p className={s.pill}>{pill.text}</p>}
    </>
  );
  const facts = (
    <>
      <dl className={s.stats}>
        {stats.map((x) => (
          <div key={x.label}>
            <dt>
              <Counter to={x.value} /> {x.label}
            </dt>
            <dd>{x.note}</dd>
          </div>
        ))}
      </dl>
      <h2 className={s.glance}>{glance.title}</h2>
      <ul className={s.tiles}>
        {glance.tiles.map((t) => (
          <li key={t.label}>
            <strong>{t.value}</strong>
            <span>{t.label}</span>
          </li>
        ))}
      </ul>
    </>
  );
  const actions = (
    <div className={s.ctas}>
      {/* phones show the short label; the full one stays for screen readers */}
      <ArrowLink href={site.apply} external>
        <span className={s.full}>Apply Now</span>
        <span className={s.short} aria-hidden="true">Apply</span>
      </ArrowLink>
      <BrochureButton code={code}>
        <span className={s.full}>Download Brochure</span>
        <span className={s.short} aria-hidden="true">Download</span>
      </BrochureButton>
    </div>
  );
  return (
    <section className={`${s.hero} ${reverse ? s.rev : ''}`}>
      {!reverse && <picture className={s.bg}>
        <source media="(max-width: 899.98px)" srcSet={bgMobileSrc ?? bgSrc ?? slide.mobile} />
        <Image src={bgSrc ?? slide.desktop} alt="" fill priority sizes="100vw" className={s.img} />
      </picture>}
      <div className={s.inner}>
        {reverse ? (
          <div className={s.split}>
            <div className={s.left}>
              {head}
              {actions}
            </div>
            <div className={s.side}>{facts}</div>
          </div>
        ) : (
          <>
            {head}
            {facts}
            {actions}
          </>
        )}
      </div>
    </section>
  );
}
