import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/seo';
import { BlogIndex, BlogPost } from '@/components/inner/Blog';
import type { Crumb } from '@/components/inner/InnerPage';
import { ContentPage } from '@/components/inner/Page';
import { programs, specializationHref } from '@/data/programs';
import { allPageSegments, BLOGS_PER_PAGE, loadBlogPost, loadBlogs, loadPage, type Block, type PageData } from '@/lib/content';

type Params = { slug: string[] };

export function generateStaticParams(): Params[] {
  const pages = allPageSegments().map((slug) => ({ slug }));
  const blogs = loadBlogs();
  const pageCount = Math.max(1, Math.ceil(blogs.length / BLOGS_PER_PAGE));
  return [
    ...pages,
    { slug: ['resources', 'blogs'] },
    ...Array.from({ length: pageCount - 1 }, (_, i) => ({ slug: ['resources', 'blogs', 'page', String(i + 2)] })),
    ...blogs.map((b) => ({ slug: ['resources', 'blogs', b.slug] })),
  ];
};

type Resolved =
  | { kind: 'blogIndex'; page: number }
  | { kind: 'post'; data: PageData; slug: string }
  | { kind: 'page'; data: PageData; crumbs: Crumb[]; programLinks?: { name: string; href: string; duration?: string; blurb?: string }[]; withFacts: boolean };

/** "3 Years (6 Semesters)" as printed in the specialization page's banner facts. */
function bannerDuration(prog: (typeof programs)[number], sp: { slug: string }): string | undefined {
  const ps = (loadPage([prog.href.slice(1), `${prog.code}-electives`, sp.slug])?.blocks ?? []).filter((b): b is Extract<Block, { t: 'p' }> => b.t === 'p').map((b) => b.x);
  const i = ps.findIndex((x) => /^duration$/i.test(x.trim()));
  return i < 0 ? undefined : [ps[i + 1], /^\(/.test(ps[i + 2] ?? '') ? ps[i + 2] : ''].filter(Boolean).join(' ');
}

/** card descriptions the client supplied where the live pages had none or only a long tagline (key: programme code / elective slug) */
const BLURB_OVERRIDES: Record<string, string> = {
  'mca/quantum-computing': "Qubits & Quantum States · Quantum Gates & Circuits · Superposition · Entanglement · Shor's Algorithm · Grover's Algorithm · Foundations of High-Performance Quantum Computing",
  'mca/mobile-application': 'Android Development · iOS Development · UI/UX Design for Mobile Apps · MVC & MVVM Architecture · Device Integration · Mobile App Development Lifecycle',
  'mca/business-intelligence': 'dashboard creation · reporting · data storytelling',
  'bca/machine-learning': 'Understand how systems learn from Data and build Models that improve decision-making without manual Programming',
  'bca/devops': 'Continuous Integration & Deployment · Automation · Cloud Deployment · Containerization (Docker/Kubernetes Awareness) · Monitoring & Collaboration',
  'bca/game-programming': 'Design, program, and animate interactive digital games using logic, creativity, and modern game engines · Unity/Unreal basics · Visual scripting · Rendering & animation',
};

/** the one-line tagline under the specialization page's banner title ("Data Science | Visualization | ..."), shown as the card description */
function bannerBlurb(prog: (typeof programs)[number], sp: { slug: string }): string | undefined {
  const fixed = BLURB_OVERRIDES[`${prog.code}/${sp.slug.toLowerCase().replace(/_/g, '-')}`];
  if (fixed) return fixed;
  const ps = (loadPage([prog.href.slice(1), `${prog.code}-electives`, sp.slug])?.blocks ?? []).filter((b): b is Extract<Block, { t: 'p' }> => b.t === 'p').map((b) => b.x.trim());
  const tag = ps.find((x, i) => i > 0 && /\|/.test(x) && x.length < 140);
  return tag?.split('|').map((x) => x.trim()).filter(Boolean).join(' \u00B7 ');
}

function resolve(segments: string[]): Resolved | null {
  const seg = segments.map((s) => decodeURIComponent(s));
  if (seg[0] === 'resources' && seg[1] === 'blogs') {
    if (seg.length === 2) return { kind: 'blogIndex', page: 1 };
    if (seg[2] === 'page' && seg.length === 4) {
      const n = Number(seg[3]);
      return Number.isInteger(n) && n >= 1 ? { kind: 'blogIndex', page: n } : null;
    }
    if (seg.length === 3) {
      const data = loadBlogPost(seg[2]);
      return data ? { kind: 'post', data, slug: seg[2] } : null;
    }
    return null;
  }
  const data = loadPage(seg);
  if (!data) return null;
  const prog = programs.find((p) => p.href === `/${seg[0]}`);
  if (prog && seg.length === 1) {
    return {
      kind: 'page',
      data,
      crumbs: [{ label: 'Home', href: '/' }, { label: `Online ${prog.name}` }],
      // a tagline that repeats on another elective (live-site copy slip) is shown only once, on its first card
      programLinks: prog.specializations
        .map((sp) => ({ name: sp.name, href: specializationHref(prog, sp), duration: bannerDuration(prog, sp), blurb: bannerBlurb(prog, sp) }))
        .map((l, i, all) => (l.blurb && all.findIndex((x) => x.blurb === l.blurb) !== i ? { ...l, blurb: undefined } : l)),
      withFacts: true,
    };
  }
  if (prog && seg.length === 3) {
    const sp = prog.specializations.find((x) => x.slug === seg[2]);
    return {
      kind: 'page',
      data,
      crumbs: [{ label: 'Home', href: '/' }, { label: `Online ${prog.name}`, href: prog.href }, { label: sp?.name ?? seg[2] }],
      withFacts: true,
    };
  }
  return { kind: 'page', data, crumbs: [{ label: 'Home', href: '/' }, { label: data.title.split(/\s[|:–-]\s/)[0] || seg[0].replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()) }], withFacts: false };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) return {};
  const path = `/${slug.join('/')}`;
  if (r.kind === 'blogIndex') return pageMeta('Blogs', 'Latest blogs and insights from DSU Online.', path);
  return pageMeta(r.data.title, r.data.description || undefined, path);
}

export default async function InnerRoute({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = resolve(slug);
  if (!r) notFound();
  if (r.kind === 'blogIndex') return <BlogIndex page={r.page} />;
  if (r.kind === 'post') return <BlogPost data={r.data} slug={r.slug} />;
  return <ContentPage slug={slug.join('/')} crumbs={r.crumbs} blocks={r.data.blocks} programLinks={r.programLinks} withFacts={r.withFacts} />;
}
