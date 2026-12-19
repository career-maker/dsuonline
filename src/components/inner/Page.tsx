import { ElectiveGrid } from './ElectiveGrid';
import { CareerFlip } from './CareerFlip';
import { FeeTabs } from '@/components/inner/FeeTabs';
import { AdmissionSteps } from './AdmissionSteps';
import { FeeTable } from './FeeTable';
import Image from 'next/image';
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { loadAboutWhy, loadFaculty, localHref, type Block } from '@/lib/content';
import { WhyTabs } from './WhyTabs';
import { AboutBand, aboutPhotos } from '@/components/sections/home/About';
import { ProgramsBand } from '@/components/sections/home/ProgramsBand';
import { WhyChoose } from '@/components/sections/home/WhyChoose';
import { cleanBlocks, slugify } from './clean';
import { headFor } from '@/data/section-heads';
import { testimonials } from '@/data/testimonials';
import { TestimonialGrid } from '@/components/ui/Testimonial';
import { ContactForm } from './ContactForm';
import { PayOptions } from './PayOptions';
import { NpfWidget } from './NpfWidget';
import { StatNumber } from './StatNumber';
import { CtaBand, InnerHero, type Crumb } from './InnerPage';
import { ProgramHero } from './ProgramHero';
import { ProgramAdvantage } from './ProgramAdvantage';
import { ProgramAbout } from './ProgramAbout';
import { ProgramFees } from './ProgramFees';
import { ProgramCurriculum } from './ProgramCurriculum';
import { ProgramLearning } from './ProgramLearning';
import { ProgramEligibility } from './ProgramEligibility';
import { CertFlip } from './CertFlip';
import { ProgramCertificate } from './ProgramCertificate';
import { faqFor } from '@/data/programme-faq';
import liveFaqs from '@/data/live-faqs.json';
import progFaqs from '@/data/programme-faqs.json';
import { buildCurriculum } from './curriculumData';
import { advantageLead, advantageTitle, dualCopy, feeCopy } from '@/data/programme-advantage';
import { dualOn } from '@/data/programme-architect';
import { FramedImage } from '@/components/ui/FramedImage';
import { Faq } from '@/components/sections/home/Faq';
import { SPEC_EXTRAS } from '@/data/spec-extras';
import { SpecCore } from './SpecCore';
import { ModuleCards } from './ModuleCards';
import { CareerShowcase } from './CareerShowcase';
import { FaqList, LeaderGrid } from './Interactive';
import {
  CardGrid,
  LearningCards,
  Checklist,
  ContactRow,
  Head,
  CtaLink,
  DocList,
  OfficeCard,
  DataTable,
  FacultyGrid,
  FacultyShowcase,
  LogoWall,
  Pic,
  Prose,
  ClassApart,
  RoleGrid,
  StoryCards,
  Sec,
  Split,
  Steps,
  Tabs,
  type Tone,
} from './Kit';
import { parseFaq, parseFaqByQuestionMarks, parsePairs, parseQuotes, splitBullets, type Img } from './parse';
import { facts as parseFacts, structure, type Section, type Sub } from './structure';
import s from './Kit.module.scss';

// social links exactly as on the live contact page
const contactSocial = [
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/dsuonline.official' },
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/dsuonline.official' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/dsu-online' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@dsuonlineofficial' },
  { name: 'X', icon: 'x', href: 'https://x.com/dsuonline' },
] as const;

type Props = {
  slug: string;
  crumbs: Crumb[];
  blocks: Block[];
  programLinks?: { name: string; href: string; duration?: string; blurb?: string }[];
  withFacts?: boolean;
};

type P = Extract<Block, { t: 'p' }>;
const isP = (b: Block): b is P => b.t === 'p';
const imgOf = (b: Block): Img => b as Img & { t: 'img' };

/** every block of a section including its sub-headings, flattened for parsers that look at the whole run */
function flat(sec: Section): Block[] {
  return [...sec.blocks, ...sec.subs.flatMap((x) => [{ t: `h${x.level}`, x: x.title } as Block, ...x.blocks])];
}

const isStepTitle = (t: string) => /^step\s*\d/i.test(t);

// ---------- generic block runs -> components

type Seg = { k: 'prose'; paras: string[] } | { k: 'checks'; items: string[] } | { k: 'pairs'; items: { title: string; text: string }[] } | { k: 'logos'; imgs: Img[] } | { k: 'figs'; items: { img: Img; cap: string }[] } | { k: 'media'; img: Img } | { k: 'table'; rows: string[][] } | { k: 'link'; x: string; href: string } | { k: 'list'; items: string[] } | { k: 'embed'; src: string } | { k: 'contacts'; items: { x: string; href: string }[] };

function segments(blocks: Block[]): Seg[] {
  const out: Seg[] = [];
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    if (b.t === 'img') {
      // picture + short caption, repeated: logo cards with captions
      const figs: { img: Img; cap: string }[] = [];
      let k = i;
      while (k + 1 < blocks.length && blocks[k].t === 'img' && blocks[k + 1].t === 'p' && (blocks[k + 1] as P).x.length < 70) {
        figs.push({ img: imgOf(blocks[k]), cap: (blocks[k + 1] as P).x });
        k += 2;
      }
      if (figs.length >= 2) {
        out.push({ k: 'figs', items: figs });
        i = k;
        continue;
      }
      const run: Img[] = [];
      while (i < blocks.length && blocks[i].t === 'img') run.push(imgOf(blocks[i++]));
      if (run.length >= 3 || (run.length === 2 && run.every((r) => (r.w ?? 999) < 400))) out.push({ k: 'logos', imgs: run });
      else run.forEach((r) => out.push({ k: 'media', img: r }));
      continue;
    }
    if (b.t === 'p') {
      const run: string[] = [];
      while (i < blocks.length && blocks[i].t === 'p') run.push((blocks[i++] as P).x);
      // long intro paragraph(s) followed by a run of short lines => prose + checklist
      let cut = run.length;
      while (cut > 0 && run[cut - 1].length <= 70) cut--;
      if (cut > 0 && run.length - cut >= 3 && cut < run.length) {
        out.push({ k: 'prose', paras: run.slice(0, cut) });
        out.push({ k: 'checks', items: [...new Set(run.slice(cut))] });
        continue;
      }
      const uniq = [...new Set(run)];
      const shortAll = uniq.every((x) => x.length <= 70);
      const pairable = uniq.length >= 4 && uniq.length % 2 === 0 && uniq.every((x, j) => (j % 2 === 0 ? x.length <= 70 : x.length > 20));
      if (pairable) {
        const items: { title: string; text: string }[] = [];
        for (let j = 0; j < uniq.length; j += 2) items.push({ title: uniq[j], text: uniq[j + 1] });
        out.push({ k: 'pairs', items });
      } else if (shortAll && uniq.length >= 3) out.push({ k: 'checks', items: uniq });
      else out.push({ k: 'prose', paras: run });
      continue;
    }
    if (b.t === 'ul') out.push({ k: 'list', items: b.items });
    else if (b.t === 'table') out.push({ k: 'table', rows: b.rows });
    else if (b.t === 'a') {
      if (/^(tel|mailto):/.test(b.href)) {
        const items: { x: string; href: string }[] = [];
        while (i < blocks.length && (blocks[i].t === 'a' || blocks[i].t === 'p') && (blocks[i].t === 'p' ? false : /^(tel|mailto):/.test((blocks[i] as { href: string }).href))) {
          items.push({ x: (blocks[i] as { x: string }).x, href: (blocks[i] as { href: string }).href });
          i++;
        }
        out.push({ k: 'contacts', items });
        continue;
      }
      out.push({ k: 'link', x: b.x, href: b.href });
    }
    else if (b.t === 'iframe') out.push({ k: 'embed', src: b.src });
    else if (b.t === 'h5' || b.t === 'h6' || b.t === 'h4') out.push({ k: 'prose', paras: [b.x] });
    i++;
  }
  return out;
}

function renderSeg(seg: Seg, key: string | number): ReactNode {
  switch (seg.k) {
    case 'prose':
      return <Prose key={key} paras={seg.paras} />;
    case 'checks':
      return <Checklist key={key} items={seg.items} cols={seg.items.length > 6 ? 2 : 1} />;
    case 'pairs':
      return <CardGrid key={key} items={seg.items} cols={seg.items.length % 3 === 0 || seg.items.length > 4 ? 3 : 2} tint />;
    case 'logos':
      return <LogoWall key={key} imgs={seg.imgs} />;
    case 'figs':
      return (
        <ul key={key} className={s.figs}>
          {seg.items.map((f) => (
            <li key={f.img.src}>
              <Pic img={f.img} sizes="260px" />
              <span>{f.cap}</span>
            </li>
          ))}
        </ul>
      );
    case 'media':
      return (
        <div key={key} className={`${s.splitMedia} ${s.single}`}>
          <Pic img={seg.img} />
        </div>
      );
    case 'table':
      return <DataTable key={key} rows={seg.rows} />;
    case 'list':
      return <Checklist key={key} items={seg.items} cols={seg.items.length > 3 && seg.items.every((x) => x.length <= 130) ? 2 : 1} />;
    case 'link':
      return /^(tel|mailto):/.test(seg.href) ? (
        <ContactRow key={key} label={seg.href.startsWith('tel') ? 'Call' : 'Email'} href={seg.href} text={seg.x} />
      ) : (
        <div key={key} style={{ justifySelf: 'start' }}>
          <CtaLink href={seg.href}>{seg.x}</CtaLink>
        </div>
      );
    case 'contacts':
      return (
        <div key={key} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 48px' }}>
          {seg.items.map((c) => (
            <ContactRow key={c.href} label={c.href.startsWith('tel') ? 'Call us' : 'Email us'} href={c.href} text={c.x} />
          ))}
        </div>
      );
    case 'embed':
      return <iframe key={key} src={seg.src} title="Embedded content" loading="lazy" className={s.splitMedia} style={{ width: '100%', aspectRatio: '16/9', border: 0 }} />;
  }
}

/** text segments beside a single picture when there is exactly one; otherwise stacked */
function Body({ blocks, head }: { blocks: Block[]; head?: ReactNode }) {
  const segs = segments(blocks);
  const media = segs.filter((x): x is Extract<Seg, { k: 'media' }> => x.k === 'media');
  const text = segs.filter((x) => x.k !== 'media');
  const wide = text.some((x) => x.k === 'pairs' || x.k === 'figs' || x.k === 'table' || x.k === 'logos' || (x.k === 'checks' && x.items.length > 6));
  if (media.length === 1 && text.length && !wide) {
    return (
      <Split media={<Pic img={media[0].img} />}>
        {head}
        {text.map((x, i) => renderSeg(x, i))}
      </Split>
    );
  }
  return (
    <div className={s.tables}>
      {segs.map((x, i) => renderSeg(x, i))}
    </div>
  );
}

/**
 * Specialization pages: one template whatever shape the content arrives in.
 * "Learning Modules" -> numbered cards, "Career Path" -> ruled list with icons; everything else keeps its normal view.
 * Content shapes handled: title/description paragraph pairs under one heading, a heading with a list, or one heading per module.
 */
/** small label above each specialisation-page heading (same pattern everywhere: label + title) */
function specEyebrow(title: string): string {
  if (/module|curriculum|syllabus/i.test(title)) return 'What you will study';
  if (/career/i.test(title)) return 'Where it can take you';
  if (/award|recogni/i.test(title)) return 'Recognised for excellence';
  if (/industr|sector/i.test(title)) return 'Where you can work';
  return 'Specialisation highlights';
}

function specViews(subs: Sub[]): ReactNode[] {
  const ps = (x: Sub) => x.blocks.filter(isP).map((b) => b.x);
  const clean = (x: Sub) => x.blocks.filter((b) => !isP(b) || b.x.trim());
  const pairsOf = (x: Sub) => {
    const bl = clean(x);
    return bl.length >= 2 && bl.every(isP) && bl.length % 2 === 0 ? parsePairs(bl) : [];
  };
  // a career list that only names the roles (no descriptions)
  const titlesOf = (x: Sub) => (/career/i.test(x.title) && x.blocks.length >= 2 && x.blocks.every(isP) ? ps(x).filter((v) => v.trim()).map((v) => ({ title: v.trim(), text: '' })) : []);
  const simple = (x: Sub) => x.blocks.length > 0 && x.blocks.every(isP) && x.blocks.length <= 2 && ps(x).join('').length < 420 && !/career/i.test(x.title);
  const wrap = (key: string, title: string, node: ReactNode) => (
    <div key={key} style={{ marginTop: 'clamp(40px, 5vw, 72px)' }}>
      <Head center eyebrow={specEyebrow(title)} title={title} />
      {node}
    </div>
  );
  const out: ReactNode[] = [];
  for (let i = 0; i < subs.length; i++) {
    const x = subs[i];
    const pairs = pairsOf(x);
    const titles = pairs.length ? [] : titlesOf(x);
    if (/career/i.test(x.title) && (pairs.length || titles.length)) {
      out.push(wrap(x.title, x.title, <CareerShowcase items={pairs.length ? pairs : titles} image="/images/inner/convocation.webp" alt="DSU graduate receiving her degree at convocation" />));
    } else if (pairs.length) {
      out.push(wrap(x.title, x.title, <ModuleCards items={pairs} />));
    } else if (!x.blocks.length && subs[i + 1] && simple(subs[i + 1])) {
      const run: Sub[] = [];
      let j = i + 1;
      while (j < subs.length && simple(subs[j])) run.push(subs[j++]);
      if (run.length >= 3) {
        out.push(wrap(x.title, x.title, <ModuleCards items={run.map((r) => ({ title: r.title, text: ps(r).join(' ') }))} />));
        i = j - 1;
        continue;
      }
      out.push(<SubView key={x.title} sub={x} />);
    } else out.push(<SubView key={x.title} sub={x} />);
  }
  return out;
}

function SubView({ sub }: { sub: Sub }) {
  if (!sub.blocks.length) return null;
  // title paragraph + description paragraph, repeated: heading and copy must read as two different things
  const onlyP = sub.blocks.every(isP);
  if (onlyP && sub.blocks.length >= 4 && sub.blocks.length % 2 === 0) {
    const pairs = parsePairs(sub.blocks);
    return (
      <div style={{ marginTop: 'clamp(40px, 5vw, 72px)' }}>
        <Head center eyebrow={specEyebrow(sub.title)} title={sub.title} />
        {/career/i.test(sub.title) ? <CareerShowcase items={pairs} image="/images/inner/convocation.webp" alt="DSU graduate receiving her degree at convocation" /> : <ModuleCards items={pairs} />}
      </div>
    );
  }
  return (
    <div style={{ marginTop: 'clamp(40px, 5vw, 72px)' }}>
      <Head center eyebrow={specEyebrow(sub.title)} title={sub.title} />
      <Body blocks={sub.blocks} />
    </div>
  );
}

// ---------- section kinds

function curriculum(sec: Section): ReactNode | null {
  const tables = flat(sec).filter((b): b is Extract<Block, { t: 'table' }> => b.t === 'table');
  if (!tables.length) return null;
  const core = tables.filter((t) => /^course code$/i.test(t.rows[0]?.[0] ?? ''));
  const elec = tables.filter((t) => !core.includes(t));
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const clean = (x: string) => x.replace(/^elective\s*[-–:]\s*/i, '').replace(/\s*\(\w+\)\s*$/, '').toLowerCase().replace(/\b\w/g, (m) => m.toUpperCase());
  const groups = [
    core.length ? { label: 'Semesters', tabs: core.map((t, i) => ({ id: `s${i}`, label: `Semester ${roman[i] ?? i + 1}`, panel: <DataTable rows={t.rows} caption={`Semester ${roman[i]}`} /> })) } : null,
    elec.length ? { label: 'Electives', tabs: elec.map((t, i) => ({ id: `e${i}`, label: clean(t.rows[0]?.[2] ?? `Elective ${i + 1}`), panel: <DataTable rows={t.rows} caption={clean(t.rows[0]?.[2] ?? '')} /> })) } : null,
  ].filter((g): g is NonNullable<typeof g> => !!g);
  return <Tabs groups={groups} />;
}

function careers(sec: Section, code: string): ReactNode {
  const ps = sec.blocks.filter(isP).map((b) => b.x);
  const cards: { title: string; items: string[] }[] = [];
  for (let i = 0; i + 1 < ps.length; i += 2) cards.push({ title: ps[i], items: splitBullets(ps[i + 1]) });
  const ind = sec.subs.find((x) => /industr/i.test(x.title));
  const pairs = ind ? parsePairs(ind.blocks) : [];
  return <CareerFlip careers={cards} industries={pairs} industriesTitle={ind?.title} code={code} />;
}

function faculty(sec: Section): ReactNode {
  const items = sec.subs.map((x) => {
    const ps = x.blocks.filter(isP).map((b) => b.x);
    const img = x.blocks.find((b) => b.t === 'img');
    return { name: x.title, creds: ps[0], role: ps[1], img: img ? imgOf(img) : undefined };
  });
  return <FacultyGrid items={items} />;
}

function learningCards(sec: Section, extra?: { title: string; text: string }): ReactNode {
  const items = sec.subs.map((x) => {
    const ps = x.blocks.filter(isP).map((b) => b.x);
    const list = x.blocks.filter((b): b is Extract<Block, { t: 'ul' }> => b.t === 'ul').flatMap((b) => b.items);
    const subIdx = ps.findIndex((p) => /^\(.*\)$/.test(p.trim()));
    const sub = subIdx >= 0 ? ps[subIdx].trim().replace(/^\(|\)$/g, '') : undefined;
    const rest = ps.filter((_, i) => i !== subIdx);
    return { title: x.title, sub, list: list.length ? list : undefined, text: list.length ? undefined : rest.join(' ') };
  });
  // programme pages: "Eligibility Overview" is part of the learning system when the page lists it as its own section
  if (extra?.text && !items.some((i) => /eligib/i.test(i.title))) items.push({ title: extra.title, sub: undefined, list: undefined, text: extra.text });
  return (
    <LearningCards
      items={items}
      intro={
        sec.blocks.length > 0 ? (
          <div style={{ marginBottom: 'clamp(22px, 3vw, 40px)' }}>
            <Body blocks={sec.blocks} />
          </div>
        ) : undefined
      }
    />
  );
}

// expanded-card details (client-supplied 2026-12-09), matched on the start of the card's designation
const LEADER_DETAIL: [string, { title: string; name?: string; email: string; phone: string }][] = [
  ['Vice-Chancellor', { title: 'In-Charge Vice-Chancellor', name: 'Mr. Puttamadappa C', email: 'vicechancellor@dsu.edu.in', phone: '9845716228' }],
  ['Registrar', { title: 'Registrar', name: 'Dr. Puttamadappa C', email: 'registrar@dsu.edu.in', phone: '9845716228' }],
  ['Professor & Director', { title: 'Director CDOE', email: 'director-oe@dsu.edu.in', phone: '9739017462' }],
];

function leaders(sec: Section): ReactNode {
  type L = { name: string; role?: string; img?: Img; paras: string[] };
  const out: L[] = [];
  let cur: L | null = null;
  for (const b of flat(sec)) {
    if (b.t === 'img') {
      cur = { name: '', paras: [], img: imgOf(b) };
      out.push(cur);
    } else if (b.t === 'h3' && cur) cur.name = b.x;
    else if ((b.t === 'h5' || b.t === 'h4') && cur) cur.role = b.x;
    else if (b.t === 'p' && cur) cur.paras.push(b.x);
  }
  return (
    <LeaderGrid
      items={out
        .filter((l) => l.name)
        .map((l) => ({
          name: l.name,
          role: l.role,
          paras: l.paras,
          detail: LEADER_DETAIL.find(([k]) => l.role?.startsWith(k))?.[1],
          img: l.img ? <Pic img={{ ...l.img, alt: l.img.alt || l.name, w: l.img.w ?? 400, h: l.img.h ?? 400 }} sizes="200px" /> : null,
        }))}
    />
  );
}

function certificates(blocks: Block[]): ReactNode {
  const imgs = blocks.filter((b) => b.t === 'img').map(imgOf);
  return (
    <div className={s.certs}>
      {imgs.map((im, i) => (
        <figure key={im.src}>
          <Pic img={im} sizes="(max-width: 600px) 100vw, 600px" />
          <figcaption>{im.alt || (i === 0 ? 'Front' : 'Back')}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** icon + label tiles ("UGC-Entitled degree", "100% online learning" ...) */
function iconTiles(blocks: Block[]): { icon: Img; label: string }[] {
  const out: { icon: Img; label: string }[] = [];
  for (let i = 0; i + 1 < blocks.length; i++) {
    const a = blocks[i];
    const b = blocks[i + 1];
    if (a.t === 'img' && (a.w ?? 999) <= 160 && b.t === 'p') out.push({ icon: imgOf(a), label: b.x });
  }
  return out;
}

function IconTiles({ items }: { items: { icon: Img; label: string }[] }) {
  return (
    <ul className={`${s.cards} ${s.g4} ${s.tint}`}>
      {items.map((t) => (
        <li key={t.label} style={{ textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 14 }}>
          <span className={s.iconDisc}>
            <Image src={t.icon.src} alt="" width={64} height={64} />
          </span>
          <h3 style={{ fontSize: 'max(16px, calc(var(--u) * 20))' }}>{t.label}</h3>
        </li>
      ))}
    </ul>
  );
}

// ---------- the page

function ReferPage({ blocks, crumbs }: { blocks: Block[]; crumbs: Crumb[] }) {
  const st = structure(blocks);
  const prog = st.sections.find((x) => /programs offered/i.test(x.title));
  const terms = st.sections.find((x) => /terms/i.test(x.title));
  const logos = st.pre.filter((b) => b.t === 'img').map(imgOf);
  const batch = st.pre.find((b): b is P => b.t === 'p' && /batch/i.test(b.x))?.x ?? 'Admissions Open for Jan 2027 Batch';
  const tcs = (terms ? terms.blocks.filter((b): b is Extract<Block, { t: 'ul' }> => b.t === 'ul').flatMap((b) => b.items) : []).filter(Boolean);
  void prog;
  return (
    <>
      <InnerHero banner={3} bannerSrc="/images/inner/banner-refer.webp" bannerMobileSrc="/images/inner/banner-refer-mobile.webp" aside={<NpfWidget height="540px" card />} crumbs={crumbs} eyebrow={batch} title="Refer & Earn" extra={[]} />
      {logos.length > 0 && (
        <Sec tone="white" center compact>
          <LogoWall imgs={logos} />
        </Sec>
      )}
      <ProgramsBand id="refer-programs" title="Programs Offered" />
      <Sec tone="white" title="Terms & Conditions">
        <div className={s.fiveUp}>
        <ol className={s.steps}>
          {tcs.map((t, i) => (
            <li key={t}>
              <span className={s.stepNo}>{String(i + 1).padStart(2, '0')}</span>
              <p style={{ marginTop: 0 }}>{t}</p>
            </li>
          ))}
        </ol>
        </div>
      </Sec>
      <CtaBand />
    </>
  );
}

function LegalPage({ blocks, crumbs }: { blocks: Block[]; crumbs: Crumb[] }) {
  const st = structure(blocks);
  const intro = [...st.hero, ...st.sections.filter((x) => !x.title).flatMap((x) => x.blocks)];
  const secs = st.sections.filter((x) => x.title);
  const body = (bl: Block[]) =>
    bl.map((b, i) =>
      b.t === 'p' ? (
        <p key={i}>{b.x}</p>
      ) : b.t === 'ul' ? (
        <ul key={i}>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      ) : b.t === 'table' ? (
        <div key={i} className={s.legalTableWrap}>
          <table className={s.legalTable}>
            <thead>
              <tr>
                {b.rows[0].map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.slice(1).map((r) => (
                <tr key={r.join('|')}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null,
    );
  return (
    <>
      <InnerHero crumbs={crumbs} title={st.h1} banner={5} />
      <section className={`${s.sec} ${s.white}`}>
        <div className={s.wrap}>
          <div className={s.legal}>
            <nav aria-label="On this page" className={s.legalToc}>
              <p>On this page</p>
              <ol>
                {secs.map((x) => (
                  <li key={x.title}>
                    <a href={`#${slugify(x.title)}`}>{x.title.replace(/:$/, '')}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <article className={s.legalBody}>
              <div>{body(intro)}</div>
              {secs.map((x) => (
                <section key={x.title} id={slugify(x.title)}>
                  <h2>{x.title.replace(/:$/, '')}</h2>
                  {body(x.blocks)}
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

// photos supplied for the inner pages (public/images/inner), swapped in for the scraped live-site ones
const ELECTIVE_PHOTOS = new Set(['artificial_intelligence', 'big_data_analytics', 'business_analytics', 'database_administration', 'devops', 'digital-marketing', 'entrepreneurship-management', 'financial_management', 'fintech', 'full_stack_develpoment', 'game_programming', 'human-resource', 'itandsystems-management', 'machine_learning', 'marketing-management', 'supply_chain_management']);
const ADMISSION_PHOTOS: Record<string, { src: string; w: number; h: number }> = {
  '/content/3796bafc-point-to-remember.png': { src: '/images/inner/eligibility.webp', w: 742, h: 742 },
  '/content/336e799b-document-required.png': { src: '/images/inner/doc-required.webp', w: 742, h: 495 },
};
const PROGS = ['mba', 'mca', 'bba', 'bca', 'bcom'] as const;
const BANNERS: Record<string, string> = { admission: '/images/inner/banner-admission.webp', 'contact-us': '/images/inner/banner-about.webp', about: '/images/inner/banner-contact.webp', /* swapped on client request (sheet #62) */ ...Object.fromEntries(PROGS.map((k) => [`online-${k}`, `/images/inner/banner-${k}.webp`])) };
const BANNERS_MOBILE: Record<string, string> = Object.fromEntries(PROGS.map((k) => [`online-${k}`, `/images/inner/banner-${k}-mobile.webp`]));
// fee-structure counselling photo per programme (client images, 2026-12-10)
const FEE_PHOTO = (slug: string) => (PROGS.some((k) => slug === `online-${k}`) ? `/images/inner/fee-${slug.replace('online-', '')}.webp` : '/images/career/handshake.webp');

function swapPhotos(blocks: Block[], slug: string): Block[] {
  const seg = slug.split('/');
  const raw = seg.length === 3 ? seg[2].toLowerCase().replace('&', 'and') : '';
  const el = [raw, raw.replace(/-/g, '_')].find((k) => ELECTIVE_PHOTOS.has(k)) ?? ''; // URL has hyphens, photo files keep underscores
  let first = true;
  return blocks.map((b) => {
    if (b.t !== 'img') return b;
    if (slug === 'admission' && ADMISSION_PHOTOS[b.src]) return { ...b, ...ADMISSION_PHOTOS[b.src] };
    if (ELECTIVE_PHOTOS.has(el) && first) {
      first = false;
      return { ...b, src: `/images/inner/el-${el}.webp`, w: 742, h: 541 };
    }
    return b;
  });
}

/** programme pages: every section gets a mini title like the home page sections */
function withEyebrow(n: ReactNode): ReactNode {
  if (isValidElement(n) && n.type === Sec) {
    const props = n.props as { title?: string; eyebrow?: string; id?: string };
    if (props.title && !props.eyebrow) {
      const h = headFor(props.title);
      if (h.eyebrow || h.title !== props.title) return cloneElement(n as ReactElement<{ eyebrow?: string; title?: string; id?: string }>, { eyebrow: h.eyebrow, title: h.title, id: props.id ?? slugify(props.title) });
    }
  }
  return n;
}

/** programme pages: the same learner stories as the home page / testimonials page, this programme's learners first (8 cards) */
function programTestimonials(slug: string) {
  const prog = ({ mba: 'MBA', mca: 'MCA', bba: 'BBA', bca: 'BCA', bcom: 'B.Com' } as Record<string, string>)[slug.replace(/^online-/, '')];
  const own = testimonials.filter((t) => t.course === prog);
  return [...own, ...testimonials.filter((t) => t.course !== prog)].slice(0, Math.max(8, own.length));
}

export function ContentPage({ slug, crumbs, blocks: raw, programLinks, withFacts = false }: Props) {
  const blocks = swapPhotos(cleanBlocks(raw), slug);
  if (slug === 'privacy-policy' || slug === 'refund-policy') return <LegalPage blocks={blocks} crumbs={crumbs} />;
  if (slug === 'refer') return <ReferPage blocks={blocks} crumbs={crumbs} />;
  const st = structure(blocks);
  const heroPs = st.hero.filter(isP);
  const preEyebrow = st.pre.filter(isP).map((b) => b.x).find((x) => x.length < 70 && !st.sections.some((sc) => sc.title === x));
  const facts = withFacts ? parseFacts(st.hero) : undefined;
  const factText = new Set<string>(facts?.flatMap((f) => [f.label, f.value, f.note ?? '']) ?? []);
  const subtitle = heroPs.find((p) => !factText.has(p.x) && !/^(Scroll|Duration|Elective)/.test(p.x) && p.x.length > 12)?.x;
  const heroImgs = st.hero.filter((b) => b.t === 'img');
  const introBlocks = st.hero.filter((b) => slug !== 'contact-us' && b.t !== 'a' && b.t !== 'img' && !(isP(b) && (factText.has(b.x) || b.x === subtitle)));
  const longSub = !withFacts && !!subtitle && subtitle.length >= 200;

  // programme hero text exactly as on dsuonline.com (its markup spells "(Online MBA)" letter by letter and hides some lines in comments)
  const EYE = 'Advance Your Career with';
  const PROG_HERO: Record<string, { eyebrow?: string; title?: string; subtitle?: string }> = {
    'online-mba': { eyebrow: EYE, subtitle: '(Online MBA)' },
    'online-mca': { eyebrow: EYE, subtitle: '(Online MCA)' },
    'online-bba': { eyebrow: EYE },
    'online-bca': {},
    'online-bcom': { eyebrow: EYE, title: 'DSU Online B.Com Program', subtitle: '(Online B.Com)' },
  };
  const ph = PROG_HERO[slug];

  let ti = withFacts && crumbs.length < 3 ? 1 : 0; // programme pages: the advantage block above is white, so The Program starts grey
  const nextTone = (): Tone => (ti++ % 2 === 0 ? 'white' : 'grey');

  // sections whose body is a single paragraph (Why DSU: accordion titles) are merged into one FAQ-style block
  // programme pages: Careers moves up to sit right after the testimonials (the live site lists it after the fees)
  const secs = (() => {
    const a = [...st.sections];
    const career = a.find((x) => /^career/i.test(x.title));
    const stories = a.find((x) => /real stories/i.test(x.title));
    if (!programLinks || !career || !stories) return a;
    a.splice(a.indexOf(career), 1);
    a.splice(a.indexOf(stories) + 1, 0, career);
    return a;
  })();
  // a lone sub-heading with no body (e.g. "Your Success Is Our Priority") is the small line above the NEXT section's title
  const kickers: Record<number, string> = {};
  secs.forEach((sc, i) => {
    const last = sc.subs[sc.subs.length - 1];
    if (last && !last.blocks.length && secs[i + 1]) {
      kickers[i + 1] = last.title;
      sc.subs = sc.subs.slice(0, -1);
    }
  });
  const nodes: ReactNode[] = [];
  let admissionSteps: string[] = [];
  let eligTextOuter: string | undefined;
  const progShortName = ({ mba: 'MBA', mca: 'MCA', bba: 'BBA', bca: 'BCA', bcom: 'B.Com' } as Record<string, string>)[slug.replace(/^online-/, '')] ?? '';
  // programme pages: the live fees section also holds "Career Path" + "Industries"; show them right after the testimonials instead
  const careerFromFees = programLinks ? secs.find((x) => /fee/i.test(x.title) && x.subs.some((y) => /career/i.test(y.title))) : undefined;
  const careerNode = (): ReactNode => {
    if (!careerFromFees) return null;
    const pairs = (sub: Sub) => parsePairs(sub.blocks).map((p) => ({ title: p.title, text: p.text.replace(/\.(?=[A-Z])/g, '. ') }));
    const cs = careerFromFees.subs.find((x) => /career/i.test(x.title));
    const is = careerFromFees.subs.find((x) => /industr/i.test(x.title));
    if (!cs || !pairs(cs).length) return null;
    return (
      <Sec key="career-path" tone={nextTone()} title={cs.title}>
        <CareerFlip careers={pairs(cs).map((p) => ({ title: p.title, text: p.text }))} industries={is ? pairs(is) : []} industriesTitle={is?.title} code={slug.replace(/^online-/, '')} />
      </Sec>
    );
  };
  // programme pages: "Eligibility Criteria / Eligibility Overview" belongs to the admission process, so it is shown inside that section
  const eligIdx = programLinks ? secs.findIndex((x) => /^eligibility/i.test(x.title) && x.subs.some((y) => /overview/i.test(y.title))) : -1;
  const eligSub = eligIdx >= 0 ? secs[eligIdx].subs.find((y) => /overview/i.test(y.title)) : undefined;
  const eligibility = eligSub ? { title: eligSub.title, text: eligSub.blocks.filter(isP).map((b) => b.x).join(' ') } : undefined;
  for (let n = 0; n < secs.length; n++) {
    if (n === eligIdx && eligibility?.text) continue;
    const sec = secs[n];
    const all = flat(sec);
    const title = sec.title;
    const key = `${title}-${n}`;
    if (!sec.blocks.length && !sec.subs.length) {
      // a heading with no body of its own is the small line above the next section's title (e.g. "Counselling")
      if (secs[n + 1] && title) kickers[n + 1] = title;
      continue;
    }

    // --- specialization pages: "About X" = copy left, photo right (same block as the programme pages' "The Program")
    const aboutImg = sec.blocks.find((b) => b.t === 'img');
    if (withFacts && crumbs.length >= 3 && /^about\b/i.test(title) && aboutImg && sec.blocks.some(isP)) {
      const ex = SPEC_EXTRAS[`${slug.split('/')[0].replace(/^online-/, '')}/${slug.split('/')[2]}`];
      nodes.push(
        <Sec key={key} tone={nextTone()}>
          <ProgramAbout
            eyebrow="Specialisation overview"
            title={ex?.aboutTitle ?? title}
            paras={ex?.about ? [ex.about] : sec.blocks.filter(isP).map((b) => b.x)}
            items={[]}
            credits={ex?.credits}
            coreLine={ex?.coreLine}
            chips={ex?.highlights}
            photo={imgOf(aboutImg).src}
            inset="/images/learn/live-classes.webp"
            alt={imgOf(aboutImg).alt || title}
          />
        </Sec>,
      );
      if (ex?.core) {
        nodes.push(
          <Sec key={`${key}-core`} tone={nextTone()}>
            <SpecCore core={ex.core} credits={ex.credits} />
          </Sec>,
        );
      }
      if (sec.subs.length) {
        nodes.push(
          <Sec key={`${key}-subs`} tone={nextTone()}>
            {specViews(sec.subs)}
          </Sec>,
        );
      }
      continue;
    }

    // --- academics: full faculty list (from the live programme pages) before the engagement section
    if (slug === 'academics-at-dsu' && /student engagement/i.test(title)) {
      const list = loadFaculty();
      nodes.push(
        <Sec key="faculty-all" id="faculty" tone="sky" title="Meet Our Faculty">
          <FacultyShowcase items={list.map((f) => ({ name: f.name, role: f.role, creds: f.creds, img: f.img ? { src: f.img, alt: f.name, w: f.w ?? 400, h: f.h ?? 500 } : undefined }))} />
        </Sec>,
      );
    }

    // --- /about: the two 'quality education' sections become the home About block (stats, photos, features)
    if (slug === 'about' && /how dsu online ensures quality education\?/i.test(title)) {
      const digital = secs.find((x) => /digital format/i.test(x.title));
      const copy = [...sec.blocks.filter(isP), ...(digital ? digital.blocks.filter(isP) : [])].map((b) => b.x);
      nodes.push(
        <AboutBand
          key={key}
          id="about-dsu"
          title={
            <>
              How DSU Online Ensures
              <br />
              Quality Education?
            </>
          }
          copy={copy.slice(0, 2)}
          after={copy.slice(2)}
          left={<FramedImage src="/images/inner/quality.webp" alt="Learner studying in the DSU library" frame={[95, 2100, 562, 541]} box={[95, 2100, 562, 541]} sizes="(max-width: 900px) 100vw, 562px" />}
          right={aboutPhotos.right}
          href="/admission"
          cta="Apply Now"
        />,
      );
      continue;
    }
    if (slug === 'about' && /digital format/i.test(title)) continue;

    // --- /about: 'Why choose' becomes the home Why Choose block (icons + certifications) plus the full benefit list
    if (slug === 'about' && /^why choose/i.test(title)) {
      const items = sec.blocks.filter(isP).map((b) => b.x);
      const copy = sec.subs.flatMap((x) => x.blocks.filter(isP)).map((b) => b.x)[0];
      nodes.push(<WhyChoose key={key} title={title} copy={copy} />);
      const why = loadAboutWhy();
      if (why.length) {
        nodes.push(
          <Sec key={`${key}-list`} tone="white" title={title}>
            <WhyTabs items={why} />
          </Sec>,
        );
      } else if (items.length) {
        nodes.push(
          <Sec key={`${key}-list`} tone="white">
            <Checklist items={items} cols={2} />
          </Sec>,
        );
      }
      continue;
    }

    // --- admission: payment methods as large coloured icons beside the payment photo
    if (/^fee payment/i.test(title)) {
      const labels = [...new Set(sec.blocks.filter(isP).map((b) => b.x))];
      const photo = sec.blocks.find((b) => b.t === 'img');
      nodes.push(
        <Sec key={key} tone={nextTone()} compact id={slugify(title)}>
          <Split media={photo ? <Pic img={imgOf(photo)} sizes="(max-width: 900px) 100vw, 480px" /> : undefined}>
            <Head title={title} />
            <PayOptions items={labels} />
          </Split>
        </Sec>,
      );
      continue;
    }

    // --- single-paragraph sections in a row => accordion with the image beside it
    if (slug === 'why-dsu-online' && sec.blocks.length === 1 && isP(sec.blocks[0]) && !sec.subs.length) {
      const run: Section[] = [];
      let m = n;
      const simple = (x: Section) => isP(x.blocks[0] ?? ({} as Block)) && !x.subs.length && x.blocks.slice(1).every((b) => b.t === 'img');
      while (m < secs.length && simple(secs[m])) {
        run.push(secs[m++]);
        if (secs[m - 1].blocks.length > 1) break; // the last item carries the side picture + award logos
      }
      if (run.length >= 3) {
        const trailing = run[run.length - 1].blocks.filter((b) => b.t === 'img');
        const img = trailing[0];
        const logos = trailing.slice(1).map(imgOf);
        nodes.push(
          <Sec key={key} tone={nextTone()} title="A Learning Experience That’s a Class Apart">
            <ClassApart img={img ? imgOf(img) : undefined} items={run.map((r) => ({ t: r.title, d: (r.blocks[0] as P).x }))} />
          </Sec>,
        );
        if (logos.length) {
          nodes.push(
            <Sec key={`${key}-logos`} tone="white" center>
              <LogoWall imgs={logos} />
            </Sec>,
          );
        }
        n = m - 1;
        continue;
      }
    }

    // --- document lists: sub-headings whose content is only download links
    const docSubs = sec.subs.filter((x) => x.blocks.length > 0 && x.blocks.every((b) => b.t === 'a'));
    if (docSubs.length >= 1 && docSubs.length === sec.subs.length && !sec.blocks.length) {
      nodes.push(
        <Sec key={key} tone={nextTone()} title={title}>
          <DocList items={docSubs.map((x) => ({ title: x.title, links: x.blocks.filter((b): b is Extract<Block, { t: 'a' }> => b.t === 'a').map((b) => ({ x: b.x, href: b.href })) }))} />
        </Sec>,
      );
      continue;
    }

    // --- contact page: office cards + maps
    if (slug === 'contact-us' && /touch/i.test(title)) {
      const lead = sec.blocks.filter(isP)[0]?.x;
      const maps = all.filter((b): b is Extract<Block, { t: 'iframe' }> => b.t === 'iframe');
      const rows = (bl: Block[]) => bl.filter((b): b is Extract<Block, { t: 'a' }> => b.t === 'a').map((b) => <ContactRow key={b.href} label={b.href.startsWith('tel') ? 'Call us' : 'Email us'} href={b.href} text={b.x} />);
      const addr = all.filter(isP).map((b) => b.x);
      const li = addr.findIndex((x) => /^location$/i.test(x));
      const campus = addr.findIndex((x) => /main campus/i.test(x));
      nodes.push(
        <Sec key={key} tone={nextTone()}>
          <div className={s.contactSplit}>
            <div>
              <Head title={title} eyebrow="Contact Us" lead={lead} />
          <div className={s.officeGrid}>
            {sec.subs.map((x) => (
              <OfficeCard key={x.title} title={x.title}>
                {rows(x.blocks)}
              </OfficeCard>
            ))}
            {li >= 0 && addr[li + 1] && (
              <OfficeCard title="Location">
                <p>{addr[li + 1]}</p>
              </OfficeCard>
            )}
            {campus >= 0 && addr[campus + 1] && (
              <OfficeCard title="DSU Main Campus">
                <p>{addr[campus + 1]}</p>
              </OfficeCard>
            )}
          </div>
              <div className={s.social}>
                <p>Follow us on Social Media</p>
                <ul>
                  {contactSocial.map((x) => (
                    <li key={x.name}>
                      <a href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.name}>
                        <Image src={`/icons/social-${x.icon}.png`} alt="" width={36} height={36} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ContactForm />
          </div>
          {maps.length > 0 && (
            <div className={s.maps}>
              {maps.map((m) => (
                <iframe key={m.src} src={m.src} title="Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ))}
            </div>
          )}
        </Sec>,
      );
      continue;
    }

    // --- FAQ
    const faq = parseFaq(all);
    if ((/frequently|faq/i.test(title) || faq.length >= 3) && (faq.length || parseFaqByQuestionMarks(all).length >= 2)) {
      const items = faq.length >= 2 ? faq : parseFaqByQuestionMarks(all);
      nodes.push(<Faq key={key} items={items} title={title} />);
      continue;
    }

    // --- testimonials
    const quotes = parseQuotes(all);
    if (quotes.length >= 2 && /stor|testimonial|experience|impact|say|review|voice/i.test(title)) {
      const lead = sec.blocks.filter(isP).find((b) => b.x.length > 30 && !/^[“"]/.test(b.x) && !quotes.some((q) => q.quote === b.x))?.x;
      nodes.push(
        <Sec key={key} tone="sky" center title={title} lead={lead}>
          {programLinks ? <TestimonialGrid items={programTestimonials(slug)} /> : <StoryCards items={quotes} grid={slug === 'student-testimonials'} />}
        </Sec>,
      );
      if (careerFromFees) nodes.push(careerNode());
      continue;
    }

    // --- programme electives grid
    if (programLinks && /elective/i.test(title) && sec.subs.length > 0) {
      const progName = ({ mba: 'MBA', mca: 'MCA', bba: 'BBA', bca: 'BCA', bcom: 'B.Com' } as Record<string, string>)[slug.replace(/^online-/, '')] ?? 'Online';
      // order: the electives first, then the interactive elective architect (anchor #pair)
      nodes.push(
        <Sec key={key} tone={nextTone()}>
          <ElectiveGrid
            items={programLinks}
            eyebrow="Customise your learning"
            title={title}
            lead={`Choose from industry-relevant electives to specialize your ${progName} and build the skills that align with your career goals.`}
          />
        </Sec>,
      );
      continue;
    }

    // --- fees
    if (/fee/i.test(title) && all.some((b) => b.t === 'table')) {
      const tables = all.filter((b): b is Extract<Block, { t: 'table' }> => b.t === 'table');
      const note = all.filter(isP).map((b) => b.x).find((x) => /^note/i.test(x));
      if (programLinks) {
        // programme pages: pitch + photo on the left, tables on the right. The description is built only from the page's own fee facts.
        const feeFacts = (facts ?? []).filter((f) => /semester fees?/i.test(f.label));
        const totalFact = (facts ?? []).find((f) => /total fees/i.test(f.label));
        const money = (v: string) => v.replace(/\/-$/, '').trim();
        const parts = feeFacts.map((f) => (f.note && /per sem/i.test(f.note) ? `${money(f.value)} per semester for the ${f.label.replace(/\s*fees?$/i, '').toLowerCase()}` : `${money(f.value)} for the ${f.label.replace(/\s*fees?$/i, '').toLowerCase()}`));
        const desc =
          totalFact && parts.length
            ? `The Online ${progShortName} costs ${money(totalFact.value)} in total. Fees are paid semester by semester: ${parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0]}. The table also shows the year-wise split.`
            : undefined;
        const h = headFor(title);
        nodes.push(
          <Sec key={key} tone={nextTone()} id={slugify(title)}>
            <ProgramFees eyebrow={h.eyebrow} title={feeCopy[slug]?.title ?? h.title ?? title} desc={feeCopy[slug]?.desc ?? desc} photo={FEE_PHOTO(slug)} note={note}>
              <div className={s.tables}>{tables.length > 1 ? <FeeTabs tables={tables.map((t) => t.rows)} /> : tables.map((t, i) => <FeeTable key={i} rows={t.rows} />)}</div>
            </ProgramFees>
          </Sec>,
        );
      } else {
        nodes.push(
          <Sec key={key} tone={nextTone()} title={title}>
            <div className={s.tables}>{tables.map((t, i) => <DataTable key={i} rows={t.rows} caption={title} />)}</div>
            {note && <p className={s.note}>{note}</p>}
          </Sec>,
        );
      }
      // (programme pages: "Career Path" + "Industries" under the fee block are shown after the testimonials, see careerNode)
      continue;
    }

    // --- curriculum tabs
    if (/curriculum/i.test(title) && all.some((b) => b.t === 'table')) {
      if (programLinks) {
        // programme pages: semester menu + electives dropdown (see curriculumData.ts)
        const data = buildCurriculum(
          all.filter((b): b is Extract<Block, { t: 'table' }> => b.t === 'table').map((b) => b.rows),
          programLinks.map((x) => x.name),
          slug.replace(/^online-/, ''),
        );
        nodes.push(
          <Sec key={key} tone={(nextTone(), 'sky')} title={title} id="curriculum">
            <ProgramCurriculum {...data} />
          </Sec>,
        );
        continue;
      }
      nodes.push(
        <Sec key={key} tone={(nextTone(), 'blue')} title={title} id="curriculum">
          {curriculum(sec)}
        </Sec>,
      );
      continue;
    }

    // --- faculty
    if (/faculty/i.test(title) && sec.subs.some((x) => x.blocks.some((b) => b.t === 'img'))) {
      nodes.push(
        <Sec key={key} tone={programLinks ? (nextTone(), 'white') : nextTone()} title={title}>
          {faculty(sec)}
        </Sec>,
      );
      continue;
    }

    // --- career options
    if (/career options/i.test(title)) {
      nodes.push(
        <Sec key={key} tone={nextTone()} title={title}>
          {careers(sec, slug.replace(/^online-/, ''))}
        </Sec>,
      );
      continue;
    }

    // --- learning system (sub-headings become cards)
    if (/learning system/i.test(title) && sec.subs.length >= 2) {
      if (programLinks) {
        // eligibility is its own section right after this one (see below), so it is not a tab here
        const learnSubs = sec.subs.filter((x) => !/eligib/i.test(x.title));
        const eligSubHere = sec.subs.find((x) => /eligib/i.test(x.title));
        const eligText = eligibility?.text ?? eligSubHere?.blocks.filter(isP).map((b) => b.x).join(' ');
        eligTextOuter = eligText;
        const items = learnSubs.map((x) => {
          const ps = x.blocks.filter(isP).map((b) => b.x);
          const list = x.blocks.filter((b): b is Extract<Block, { t: 'ul' }> => b.t === 'ul').flatMap((b) => b.items);
          const subIdx = ps.findIndex((p) => /^\(.*\)$/.test(p.trim()));
          const sub = subIdx >= 0 ? ps[subIdx].trim().replace(/^\(|\)$/g, '') : undefined;
          return { title: x.title, sub, list: list.length ? list : undefined, text: list.length ? undefined : ps.filter((_, i) => i !== subIdx).join(' ') };
        });
        nodes.push(
          <Sec key={key} tone={(nextTone(), 'grey')} id={slugify(title)}>
            <ProgramLearning eyebrow={headFor(title).eyebrow} title={headFor(title).title ?? title} intro={sec.blocks.filter(isP).map((b) => b.x).filter((x) => x.length > 40)} items={items} />
          </Sec>,
        );
        if (eligText) {
          nodes.push(
            <Sec key={`${key}-elig`} tone="sky" id="eligibility">
              <ProgramEligibility name={progShortName} text={eligText} />
            </Sec>,
          );
        }
        continue;
      }
      nodes.push(
        <Sec key={key} tone={nextTone()} title={title}>
          {learningCards(sec, eligibility)}
        </Sec>,
      );
      continue;
    }

    // --- admission steps
    const stepSubs = sec.subs.filter((x) => isStepTitle(x.title) || /^(registration|online application|document verification|admissions? confirmation)$/i.test(x.title));
    if (stepSubs.length >= 3) {
      const rest = sec.subs.filter((x) => !stepSubs.includes(x));
      const steps = stepSubs.map((x) => ({ title: x.title.replace(/^step\s*\d+\s*[:.-]?\s*/i, ''), text: x.blocks.filter(isP).map((b) => b.x).join(' ') }));
      const stepImg = all.find((b) => b.t === 'img');
      nodes.push(
        programLinks ? (
          <Sec key={key} tone="white">
            <AdmissionSteps eyebrow={headFor(title).eyebrow} title={headFor(title).title} steps={steps} />
          </Sec>
        ) : (
          <Sec key={key} tone={nextTone()} title={title}>
            <Steps items={steps} />
          </Sec>
        ),
      );
      if (programLinks) {
        admissionSteps = steps.map((x) => x.title);
        nodes.push(<span key="faq-slot" hidden />); // replaced by the FAQ + banner once the page facts are known (see below)
      }
      for (const r of rest) {
        const rimg = r.blocks.find((b) => b.t === 'img');
        nodes.push(
          <Sec key={`${key}-${r.title}`} tone="sky">
            <Split media={rimg ? <Pic img={imgOf(rimg)} /> : undefined}>
              <h3 style={{ fontSize: 'max(22px, calc(var(--u) * 36))', fontWeight: 700, lineHeight: 1.2, color: '#212121' }}>{r.title}</h3>
              <Prose paras={r.blocks.filter(isP).map((b) => b.x)} />
              <div className={s.progBtns}>
                {[['MBA', '/online-mba'], ['MCA', '/online-mca'], ['BBA', '/online-bba'], ['BCA', '/online-bca'], ['B.Com', '/online-bcom']].map(([n, h]) => (
                  <CtaLink key={h} href={h}>
                    {n}
                  </CtaLink>
                ))}
              </div>
            </Split>
          </Sec>,
        );
      }
      continue;
    }
    const stepList = sec.blocks.find((b): b is Extract<Block, { t: 'ul' }> => b.t === 'ul' && b.items.length >= 3 && b.items.every((x) => /^step\s*\d/i.test(x)));
    if (stepList) {
      const names = ['Registration', 'Online Application', 'Document Verification', 'Admissions Confirmation'];
      const steps = stepList.items.map((x, i) => {
        const body = x.replace(/^step\s*\d+\s*[:.-]?\s*/i, '');
        const nm = names.find((t) => body.toLowerCase().startsWith(t.toLowerCase())) ?? (/^admissions?\s+confirmation/i.test(body) ? body.match(/^admissions?\s+confirmation/i)![0] : undefined);
        return nm && stepList.items.length === 4 ? { title: nm.replace(/^admission /i, 'Admissions '), text: body.slice(nm.length).trim() } : { title: `Step ${i + 1}`, text: body };
      });
      const img = sec.blocks.find((b) => b.t === 'img');
      nodes.push(
        <Sec key={key} tone={nextTone()} title={title} eyebrow={kickers[n]} lead={sec.blocks.filter(isP)[0]?.x}>
          {img ? (
            <div className={s.stepsSplit}>
              <Steps items={steps} />
              <div className={s.splitMedia}>
                <Pic img={imgOf(img)} sizes="(max-width: 900px) 100vw, 440px" className={s.cover} />
              </div>
            </div>
          ) : (
            <Steps items={steps} />
          )}
        </Sec>,
      );
      continue;
    }

    // --- leaders (about)
    if (/message from the leadership/i.test(title)) {
      nodes.push(
        <Sec key={key} tone={nextTone()} title={title}>
          {leaders(sec)}
        </Sec>,
      );
      continue;
    }

    // --- certificate pair
    const imgs = all.filter((b) => b.t === 'img');
    if ((/certificate|added value/i.test(title) || (sec.blocks.length > 0 && sec.blocks.every((b) => b.t === 'img') && imgs.length <= 3)) && imgs.length >= 2) {
      nodes.push(
        programLinks && imgs.length >= 2 ? (
          <Sec key={key} tone={nextTone()} id={slugify(title)}>
            <ProgramCertificate eyebrow={headFor(title).eyebrow} title={headFor(title).title ?? title} photo="/images/inner/convocation.webp">
              <CertFlip front={{ src: imgOf(imgs[0]).src, alt: imgOf(imgs[0]).alt || 'Sample certificate, front' }} back={{ src: imgOf(imgs[1]).src, alt: imgOf(imgs[1]).alt || 'Sample certificate, back' }} />
            </ProgramCertificate>
          </Sec>
        ) : (
          <Sec key={key} tone={nextTone()} center title={title}>
            {certificates(sec.blocks)}
          </Sec>
        ),
      );
      continue;
    }

    // --- icon tiles
    const tiles = iconTiles(sec.blocks);
    if (tiles.length >= 4) {
      const lead = sec.blocks.filter(isP).find((b) => b.x.length > 80)?.x;
      nodes.push(
        <Sec key={key} tone="blue" center title={title} lead={lead}>
          <IconTiles items={tiles} />
        </Sec>,
      );
      continue;
    }

    // --- stats (placement counters: h3 number + p label)
    const statSubs = sec.subs.filter((x) => /^[\d,]+\+?$/.test(x.title));
    if (statSubs.length >= 3) {
      nodes.push(
        <Sec key={key} tone="blue" center title={title} eyebrow={kickers[n]}>
          <ul className={s.stats}>
            {statSubs.map((x) => (
              <li key={x.title + x.blocks[0]}>
                <b>
                  <StatNumber text={x.title} />
                </b>
                <span>{x.blocks.filter(isP)[0]?.x}</span>
              </li>
            ))}
          </ul>
        </Sec>,
      );
      continue;
    }

    // --- mixed: sub-headings that all hold a few lines become cards
    const cardSubs = sec.subs.length >= 2 && sec.subs.every((x) => !x.blocks.some((b) => b.t === 'img' || b.t === 'table') && x.blocks.reduce((t, b) => t + (isP(b) ? b.x.length : b.t === 'ul' ? b.items.join('').length : 0), 0) < 700);
    const hasLead = sec.blocks.length > 0;
    const spec = withFacts && crumbs.length >= 3; // specialization pages share one card template

    if (!spec && cardSubs && !hasLead) {
      nodes.push(
        <Sec key={key} tone={nextTone()} title={title}>
          {learningCards({ ...sec, blocks: [] })}
        </Sec>,
      );
      continue;
    }

    // --- empty-title block (callout)
    if (!title && sec.subs.length) {
      const sub = sec.subs[0];
      nodes.push(
        <Sec key={key} tone="sky" center narrow>
          <h3 style={{ fontSize: 'max(22px, calc(var(--u) * 36))', fontWeight: 700, lineHeight: 1.25 }}>{sub.title}</h3>
          <div style={{ marginTop: 12 }}>
            <Body blocks={sub.blocks} />
          </div>
        </Sec>,
      );
      continue;
    }

    // --- programme pages: "Why DSU Online <X>?" = text + benefits left, programme photo right
    if (programLinks && /^why\b/i.test(title) && !sec.subs.length) {
      const [pw, ph] = [538, 522];
      const paras = sec.blocks.filter(isP).filter((b) => b.x.length > 90).map((b) => b.x);
      const benefits = sec.blocks.filter(isP).filter((b) => b.x.length <= 90).map((b) => b.x);
      nodes.push(
        <Sec key={key} tone={nextTone()}>
          <ProgramAbout
            title={title}
            paras={paras}
            items={benefits}
            photo="/images/inner/prog-main-v2.webp"
            inset="/images/inner/prog-inset-v2.webp"
            alt={`Learner pursuing ${title.replace(/^why\s+(choose\s+(an?\s+)?)?|\?$/gi, '')}`}
          />
        </Sec>,
      );
      continue;
    }

    // --- short call-to-action block (heading + one line + button): one compact band instead of a tall section
    const ctaLink = sec.blocks.find((b): b is Extract<Block, { t: 'a' }> => b.t === 'a');
    if (ctaLink && !sec.subs.length && sec.blocks.every((b) => b.t === 'a' || (isP(b) && b.x.length <= 140))) {
      nodes.push(
        <Sec key={key} tone={nextTone()} compact id={slugify(title)}>
          <div className={s.ctaStrip}>
            <div>
              {title && <h2>{title}</h2>}
              {sec.blocks.filter(isP).map((b) => (
                <p key={b.x}>{b.x}</p>
              ))}
            </div>
            <div className={s.ctaLinks}>
              {sec.blocks.filter((b): b is Extract<Block, { t: 'a' }> => b.t === 'a').map((l) => (
                <CtaLink key={l.href} href={l.href}>
                  {l.x}
                </CtaLink>
              ))}
            </div>
          </div>
        </Sec>,
      );
      continue;
    }

    // --- default
    const segs0 = segments(sec.blocks);
    const oneMedia = segs0.filter((x) => x.k === 'media').length === 1 && segs0.some((x) => x.k !== 'media') && !segs0.some((x) => x.k === 'pairs' || x.k === 'figs' || x.k === 'table' || x.k === 'logos' || (x.k === 'checks' && x.items.length > 6));
    nodes.push(
      <Sec key={key} tone={nextTone()} title={oneMedia ? undefined : title || undefined} narrow={!imgs.length && !sec.subs.length && sec.blocks.every((b) => b.t === 'p' && b.x.length > 80)}>
        {hasLead && <Body blocks={sec.blocks} head={oneMedia ? <Head title={title || undefined} /> : undefined} />}
        {!spec && cardSubs && hasLead ? <div style={{ marginTop: 28 }}>{learningCards({ ...sec, blocks: [] })}</div> : spec ? specViews(sec.subs) : sec.subs.map((x) => <SubView key={x.title} sub={x} />)}
      </Sec>,
    );
  }

  // programme pages: one shared hero template, every value derived from the page content (CMS fields later)
  const fv = (l: RegExp) => facts?.find((f) => l.test(f.label));
  const dur = fv(/duration/i);
  const num = (x?: string) => Number(/\d+/.exec(x ?? '')?.[0] ?? 0);
  const feeN = Number((fv(/total fees/i)?.value ?? '').replace(/[^\d]/g, ''));
  const credits = (() => {
    const rows = raw.flatMap((b) => (b.t === 'table' ? b.rows : []));
    const grand = rows.find((r) => /^(grand total|total program credits)$/i.test(r[0] ?? ''));
    if (grand) return Number(grand[1]) || 0;
    const per = rows.filter((r) => /^total credits$/i.test(r[0] ?? '')).map((r) => Number(r[1]) || 0);
    return per.length === num(dur?.note) ? per.reduce((a, b) => a + b, 0) : 0;
  })();
  const progShort = ({ mba: 'MBA', mca: 'MCA', bba: 'BBA', bca: 'BCA', bcom: 'B.Com' } as Record<string, string>)[slug.replace(/^online-/, '')];
  const nElec = programLinks?.length ?? 0;
  const HERO_DESC: Record<string, string> = {
    'online-mba': 'The Online Master of Business Administration at Dayananda Sagar University is designed for future business leaders and ambitious learners seeking career growth through flexible, industry-relevant learning.',
  };
  const programHero =
    withFacts && crumbs.length < 3 && progShort && dur ? (
      <ProgramHero
        code={slug.split('/')[0].replace(/^online-/, '')}
        crumbs={crumbs}
        badges
        bgSrc={BANNERS[slug]}
        bgMobileSrc={BANNERS_MOBILE[slug]}
        bgIndex={[...slug].reduce((n, c) => n + c.charCodeAt(0), 0)}
        eyebrow="Your next chapter starts here"
        lines={['Lead with', 'Knowledge.']}
        name={progShort}
        closing="Degree Online."
        desc={HERO_DESC[slug] ?? (subtitle ?? raw.filter(isP).find((b) => b.x.length > 150)?.x)?.split(/(?<=\.)\s/)[0]}
        pill={dualOn(slug) && fv(/^elective$/i) && nElec > 1 ? { text: `Every learner specialises in 2 of ${nElec} electives` } : undefined}
        stats={[
          { value: num(dur.value), label: /year/i.test(dur.value) ? (num(dur.value) > 1 ? 'Years' : 'Year') : 'Months', note: 'Programme duration' },
          { value: num(dur.note), label: 'Semesters', note: 'Structured learning' },
          ...(credits ? [{ value: credits, label: '', note: 'Total credits' }] : []),
        ]}
        glance={{
          title: `Explore your ${progShort} at a glance`,
          tiles: [
            { value: '100%', label: 'Online learning' },
            ...(feeN ? [{ value: `\u20B9${feeN.toLocaleString('en-IN')}`, label: 'Total programme fees' }] : []),
            ...(nElec && slug !== 'online-mca' ? [{ value: String(nElec), label: 'In-demand electives' }] : []),
            { value: 'Live + Recorded', label: 'Learning sessions' },
          ],
        }}
      />
    ) : null;

  // specialization pages: the programme hero, then the shared learner stories + home FAQ after the page's own sections
  const isSpec = withFacts && crumbs.length >= 3;
  const specRoot = slug.split('/')[0].replace(/^online-/, '');
  const specProg = ({ mba: 'MBA', mca: 'MCA', bba: 'BBA', bca: 'BCA', bcom: 'B.Com' } as Record<string, string>)[specRoot];
  const specName = crumbs[crumbs.length - 1]?.label ?? '';
  const specHero =
    isSpec && specProg && dur ? (
      <ProgramHero
        code={slug.split('/')[0].replace(/^online-/, '')}
        crumbs={crumbs}
        eyebrow={preEyebrow ?? 'Your next chapter starts here'}
        lines={[`Online ${specProg}`, 'Program']}
        grow=""
        reverse
        name={specName}
        closing=""
        desc={subtitle?.split('|').map((x) => x.trim()).filter(Boolean).join(' · ')}
        stats={[
          { value: num(dur.value), label: /year/i.test(dur.value) ? (num(dur.value) > 1 ? 'Years' : 'Year') : 'Months', note: 'Programme duration' },
          ...(num(dur.note) ? [{ value: num(dur.note), label: 'Semesters', note: 'Structured learning' }] : []),
        ]}
        glance={{
          title: `Explore your ${specName} specialisation at a glance`,
          tiles: [
            { value: '100%', label: 'Online learning' },
            ...(facts ?? []).filter((f) => !/duration/i.test(f.label) && /\d/.test(f.value)).map((f) => ({ value: f.value.replace(/\/-$/, '').replace(/^INR\s*/i, '₹'), label: f.note ? `${f.label} (${f.note})` : f.label })),
          ],
        }}
      />
    ) : null;
  // programme pages: FAQ + closing banner go where the admission section left its slot
  const faqAt = nodes.findIndex((n) => isValidElement(n) && n.key === 'faq-slot');
  if (programLinks && progShort && faqAt >= 0) {
    const copy = faqFor({
      name: progShort,
      code: slug.replace(/^online-/, ''),
      years: /year/i.test(dur?.value ?? '') ? num(dur?.value) : undefined,
      semesters: num(dur?.note) || undefined,
      credits: credits || undefined,
      fee: fv(/total fees/i)?.value,
      electives: programLinks.map((x) => x.name),
      steps: admissionSteps,
      eligibility: eligTextOuter,
      about: (HERO_DESC[slug] ?? subtitle ?? raw.filter(isP).find((b) => b.x.length > 150)?.x)?.split(/(?<=\.)\s/)[0],
      dual: dualOn(slug) && !!fv(/^elective$/i) && !!dualCopy[slug],
    });
    nodes.splice(
      faqAt,
      1,
      <Faq key="faq" items={(progFaqs as Record<string, { q: string; a: string[]; list?: string[] }[]>)[slug.replace(/^online-/, '')] ?? liveFaqs} title="Frequently Asked Questions" />,
    );
  }

  return (
    <>
      {programHero ?? specHero ?? <InnerHero size={withFacts ? (crumbs.length >= 3 ? 'gradient' : 'full') : 'short'} badges={slug === 'about'} bannerSrc={BANNERS[slug]} bannerMobileSrc={BANNERS_MOBILE[slug]} banner={[...slug].reduce((n, c) => n + c.charCodeAt(0), 0)} crumbs={crumbs} eyebrow={ph ? ph.eyebrow : preEyebrow} title={ph?.title ?? st.h1} subtitle={ph ? ph.subtitle : withFacts || !longSub ? subtitle : undefined} facts={facts} extra={st.hero} />}
      {programHero && progShort && (
        <ProgramAdvantage
          title={advantageTitle[slug]}
          name={progShort}
          lead={advantageLead[slug] ?? `A flexible ${num(dur?.value)}-${/year/i.test(dur?.value ?? '') ? 'year' : 'month'} online programme with in-demand electives for learners across industries.`}
          dual={dualOn(slug) && fv(/^elective$/i) && dualCopy[slug] ? { text: dualCopy[slug], href: '#pair' } : undefined}
          bannerSrc="/images/inner/advantage-banner-v2.webp"
        />
      )}
      {longSub && slug === 'student-testimonials' && subtitle && (
        <Sec tone="white" compact>
          <div className={s.introFull}>
            <h2>Testimonials</h2>
            <p>{subtitle.replace(/^Testimonials\s+/, '')}</p>
          </div>
        </Sec>
      )}
      {(longSub ? slug !== 'student-testimonials' : false) || (introBlocks.length > 0 && !withFacts) ? (
        <Sec tone="white" narrow={!heroImgs.length} center={!heroImgs.length}>
          <Body blocks={[...(longSub ? ([{ t: 'p', x: subtitle } as Block]) : []), ...introBlocks, ...heroImgs.slice(0, 1)]} />
        </Sec>
      ) : null}
      <div data-spec={withFacts && crumbs.length >= 3 ? '' : undefined} style={{ display: 'contents' }}>
        {programLinks ? nodes.map(withEyebrow) : nodes}
      </div>
      {isSpec && specProg ? (
        <CtaBand title={`Advance Your ${specName} Skills`} text={`Online ${specProg} Program - ${specName}${fv(/total fees/i) ? ` · Total Fees ${fv(/total fees/i)!.value}` : ''}`} apply="Apply Now!" />
      ) : (
        <CtaBand enquire={!programLinks} />
      )}
    </>
  );
}

export { localHref };
