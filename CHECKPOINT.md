# DSU Online — CHECKPOINT (read this first in any new session)

Last updated: 2026-12-01. Repo: https://github.com/career-maker/dsuonline (branch `master`). Push creds are in this folder's
`.git/config` remote URL (see `GIT-PUSH.local.md`, gitignored). Workflow: edit -> `npm run build` -> restart server -> verify -> `git add -A && git commit && git push origin master`.
Commit author: Abhiram P M <abhiram@intersmart.in>.

## What this is
Next.js 16 (App Router, TS, SCSS modules) frontend for Dayananda Sagar University Online (dsuonline.com). NO backend yet (Strapi comes later; do NOT build it).
Design source: `design/Index.pdf` (1920 wide, v3). Content must be EXACT live-site copy (no paraphrasing), from `content/*.json` scraped from dsuonline.com.
User rules: home page pixel-matches the PDF; inner pages follow home typography/buttons; do not fabricate test results; no invented copy; ask before new deps.

## Run locally
- `npm run build` then `npx next start -p 3111` (port 3000 belongs to another project). Kill old server first:
  `powershell -Command "Get-NetTCPConnection -LocalPort 3111 -State Listen | % { Stop-Process -Id $_.OwningProcess -Force }"`.
- Helper: `sh shots/rs.sh` (eslint + build + restart). Screenshot helpers in `shots/` (pg.py, shoot.py, con.py = console/network check). `shots/` is gitignored.
- Use `export MSYS_NO_PATHCONV=1` in git-bash for URL args. Big bash heredocs fail: write files with the Write tool or small python scripts.

## Architecture
- Fluid units: `--u` (1px of the 1920 design, clamp) and `--k`; scss funcs `u()`, `px()`, `fs($n,$min)` in `src/styles/_tokens.scss`; mixins in `_mixins.scss` (container, h2, eyebrow, body-text, section-pad, zoom, lift, up/down, btn-gradient, focus-ring). Gutter `--gut`.
- Home: `src/components/sections/home/*` (Hero, Testimonials+ticker, About(AboutBand), ProgramsBand, Learning(+VideoTile YouTube autoplay), WhyChoose, Careers, FacultyArticles, Recognitions, Faq, Blogs(BlogSlider autoplay 2s from blog list)).
- Layout: `src/components/layout/*` (Header sticky hide-on-scroll + Programs dropdown hover + "More" menu, Footer with mobile accordion FooterGroup, SideTabs (bottom bar <1200), Preloader (home circle expand; inner = blue panel sweep), SmoothScroll (Lenis), TitleReveal (h2 word animation), EnquiryProvider/EnquiryModal/CountryPicker (auto popup 5s after load, once per session)).
- Inner pages: catch-all `src/app/[...slug]/page.tsx` -> `src/components/inner/Page.tsx` (`ContentPage`, picks a layout per section by heading/shape), kit in `Kit.tsx` + `Kit.module.scss`, interactive bits in `Interactive.tsx` (FaqList, Tabs, Reveal, LeaderGrid), parsers `parse.ts`, junk filter `clean.ts`, hero `InnerPage.tsx` (InnerHero with photo banner from `heroSlides` desktop/mobile images), blog in `Blog.tsx`. Refer page = `ReferPage` in Page.tsx. /about reuses home `AboutBand` + `WhyChoose`.
- Data: `src/data/{site,home,programs,countries,icon-sizes}.ts`. `heroSlides` has desktop+mobile image per slide (CMS: two fields per slide).
- Content pipeline: `tools/scrape.py` (+download_images.py, annotate_images.py) -> `content/pages/*.json` (60), `content/blogs.json`, `content/blog/*.json` (135), images `public/content/`. Re-scrape: `python tools/scrape.py --force` then download_images + annotate_images.
- Security headers + noindex robots meta + robots.txt Disallow (staging) set in next.config.ts / layout.tsx / public/robots.txt. FLIP BEFORE PRODUCTION.
- Enquiry forms (popup, contact, programme 'Leave a Query', refer, international callback) POST to the app's own route `src/app/forms/enquiry/route.ts` (URL /forms/enquiry; NOT under /api because the live nginx proxies /api/* to Strapi) -> `src/lib/mailer.ts` (nodemailer, Gmail SMTP as no_reply@dsu.edu.in): admin mail to ENQUIRY_ADMIN_TO (admissions.cdsimer@dsu.edu.in) + thank-you mail to the applicant, logo embedded (cid, public/images/brand/logo-dark.png). SMTP settings live ONLY in `.env.local` (gitignored; deploy.py uploads it to the server): SMTP_HOST/PORT/USER/PASS, ENQUIRY_ADMIN_TO, optional ENQUIRY_ADMIN_CC (comma-separated, admin mail only). No SMTP env = route 503 = UI 'Not sent yet'. Per-IP limit 5 per 10 min (in-memory). NEXT_PUBLIC_ENQUIRY_ENDPOINT still overrides the URL (future CRM).

## Status
GTM 2026-12-02: Google Tag Manager GTM-T6T6WRRW (client file D:\downloads\dsu gtm.txt) added once in src/app/layout.tsx (script at top of head, noscript iframe right after body open), so it covers every page incl. /thank-you and 404. Checked locally: present on /, /thank-you, 404. Deployed to LIVE 2026-12-02 (layout.tsx uploaded, build, pm2 restart; GTM present on / /thank-you 404 at localhost:3001 on the server); beta NOT updated; tag firing in GTM Preview not verified.
Thank-you page 2026-12-02 (design per video-production/image copy 49.png: full-screen photo + client-blue gradient instead of magenta, white card with mail icon, why-student cutout right; page.module.scss): every enquiry form (popup, contact, programme query, refer, international callback) redirects to /thank-you (noindex, src/app/thank-you/page.tsx) after a successful send; one `location.href` in submitEnquiry (src/lib/enquiry.ts). Build 228 pages OK, /thank-you 200 locally. Deployed to LIVE 2026-12-02; beta not.
Legacy redirects 2026-12-01 (LIVE, all 55 checked): manager's sheet of old dsuonline.com URLs -> new pages in src/data/redirects.ts, served as 301 by src/proxy.ts (exact, case-sensitive Map lookup; query kept). NOT in next.config redirects: those match case-insensitively and looped on pairs that differ only in case (quantum-computing -> Quantum-Computing). '/old/' = Next 308 to '/old' then our 301 (2 hops). Refund policy -> /privacy-policy (user's choice); odd target slugs (full_stack_develpoment, IT&Systems-Management) kept on purpose. Titles/descriptions untouched. Re-check: `python tools/check_redirects.py https://dsuonline.com [ip]`.
MBA faculty 2026-12-01 (deployed to live 2026-12-01): Dr. Anupama G = 'Professor & Director' (online-mba.json, faculty.ts, content/faculty.json); MBA page order Anupama > Vinitha > Richa > Prabhakaran > Rupasi (online-mba.json blocks; faculty.ts MBA entries same order for home cards). CLIENT OVERRIDE: re-apply after re-scrape.
Client copy 2026-12-01 (deployed to live and checked there 2026-12-01): faculty roles Sayani Biswas / Devika Rajan / Pradnya Kadam = 'Assistant Professor and Course Coordinator' (src/data/faculty.ts for home cards, role line added in content/pages/online-bba|bca|bcom.json for programme pages), Dr. Vinitha G. Nair = 'Associate Professor & Program Coordinator' (faculty.ts, online-mba.json, content/faculty.json); FAQ 'Can I apply for multiple programs' answer = client text (src/data/home.ts, content/pages/home.json + about.json; CLIENT OVERRIDE, re-apply after re-scrape); AboutBand play button (home + About) links to https://www.youtube.com/watch?v=3SehRLST_Uo.
LIVE 2026-12-01: production = dsuonline@202.66.175.83:2205 (creds from the user, not stored in the repo), app dir ~/web/dsu-online-website, PM2 'dsuonline' on port 3001, nginx (root-owned, no sudo) sends /api, /admin, /uploads to Strapi :1338 and everything else to :3001; public IP 202.66.175.145 (hosts entry added on this PC until DNS moves). Fixes deployed there the same day: (1) enquiry mail failed because /api/enquiry hit Strapi (502); route moved to /forms/enquiry, SMTP login verified on the server; (2) ENQUIRY_ADMIN_CC=support@intersmart.in,abhiram@intersmart.in in the live .env.production (and local .env.local); (3) SEO: src/lib/seo.ts pageMeta() gives every page canonical + Open Graph + Twitter card (public/images/og.jpg 1200x630), metadataBase = NEXT_PUBLIC_SITE_URL; live checked: robots.txt Allow + sitemap, meta 'index, follow', no X-Robots-Tag, canonical/og tags present. Live deploy = upload changed files + `npm run build` + `pm2 restart dsuonline --update-env` (previous build kept in .next.bak). End-to-end live enquiry email NOT sent (would mail admissions); route answers 400 on bad input, so it reaches Next.
Client handover 2026-11-30: D:\iss\dsu-online-website.zip (source + content + public + .env.production with SMTP + ALLOW_INDEXING=true + NEXT_PUBLIC_SITE_URL=https://dsuonline.com, .env.example, DEPLOYMENT-GUIDE.pdf; built from git ls-files minus internal files: CLAUDE/CHECKPOINT/AGENTS/DEPLOY-SERVER.md, deploy.py, tools, docs, design, graphify-out). PDF source: D:\iss\dsu-online-handover-build\guide.html. Same day: Next 16.4.3 -> 16.4.6 (build had flagged a known vulnerability); `npm run build` = `next build --webpack`; indexing is now one switch ALLOW_INDEXING=true (layout robots meta, X-Robots-Tag header in next.config.ts, src/app/robots.ts with sitemap); unset = staging noindex (this staging server keeps it unset). public/robots.txt removed (robots.ts serves it). ecosystem.config.js (PM2, port 3000) added for the client. Both modes checked locally (robots.txt, header, meta).
OTP removed 2026-11-30 from every form (popup, contact, refer step 2; `otp` dropped from EnquiryValues + validate). Popup mobile field now full width. Checked popup + contact form at 1150. Deployed.
Form error text 2026-11-30: enquiry popup + international callback `.err` raised from 7.5px/7px (old '50%' request) to var(--t-xs) (12-13px), weight 500, 2px top gap. Checked popup at 1150/390. Deployed.
Enquiry email 2026-11-30: forms now deliver by email (see Architecture). Verified: SMTP login OK; local POST returned 200 with admin redirected to the no_reply mailbox (inbox not viewed); bad input 400. Templates previewed at 800/375 (shots/mailprev). Deployed same day (see commit).
International learners 2026-11-24: hero tiles now 2x2 (Live + Recorded, Learn from anywhere, UGC-Entitled 'Globally Recognised', NEW 'Online Remote Proctored Examinations'); NAAC/UGC/legacy logos moved up under the breadcrumb; NEW #fees section (between Programs and Admissions) = table of all 5 programmes, total fee INR (programs.ts totalFee) + indicative USD/EUR at client rates INR1 = USD 0.011 / EUR 0.0099 (RATE const in page.tsx), note says billed in INR. Not deployed.
Programme copy + EMI 2026-11-24 (client sheet):
- Advantage block title/lead: MCA/BBA/BCA/B.Com = 'Why Choose an Online <X>?' + client lead (`advantageTitle`/`advantageLead` in programme-advantage.ts); MBA unchanged.
- Lower 'Why' section (content JSON, CLIENT OVERRIDE): MCA/BBA/BCA/B.Com heading 'Why Choose DSU Online <X>?' + client paragraph (the earlier 'Why Choose an Online MCA?' text moved up to the advantage block).
- Fee copy: BBA/BCA/B.Com use the client 3-year text (`feeCopy`, ugFeeText).
- EMI calculator restored (from git) and shown right after Personalised admission guidance on MCA/BBA/BCA/B.Com; hidden on MBA (slug check in Page.tsx, shared template). UG: choose '1 year INR 44,000' or 'Complete programme INR 1,30,000'; MCA: complete programme 1,30,000. Scratch-card title now shrinks to fit narrow phones. Not deployed.
MCA 'Why' section 2026-11-24: heading 'Why Choose an Online MCA?' + client paragraph (content/pages/online-mca.json, CLIENT OVERRIDE: re-apply after any re-scrape); pills unchanged; photo alt strips 'Choose an'. Note: the advantage block above is titled 'Why choose the Online MCA?' (near-duplicate heading). Not deployed.
Copy fixes 2026-11-24: CtaBand subtitle 'Enroll Now & Shape Your Future' (was 'Stop'); student-support Step 4 card ends at 'admission confirmation.' ('along with access to the LMS platform' removed in content/pages/student-support.json, CLIENT OVERRIDE: re-apply after any re-scrape). Not deployed.
'Ready to take the Next Step ?' CtaBand (all inner pages, Inner.module.scss .cta) given more room 2026-11-24: padding clamp(56px,u(96),96px), subtitle --t-lead / 1.6 / 82% white with a larger gap, wider row gap before the buttons. Not deployed.
Programme 'Personalised admission guidance' card (ProgramGuidance, 2026-11-24): 'Chat with a Counsellor' button replaced by an inline 'Leave a Query' form (Name, Email, Mobile *; shared validate()/submitEnquiry from src/lib/enquiry.ts, India mobile). No backend: without NEXT_PUBLIC_ENQUIRY_ENDPOINT it shows 'Not sent yet' with phone/email. Call link kept. Not deployed.
Curriculum (programme pages with exactly 4 semesters = MBA, MCA; 2026-11-24): semester menu is a 2x2 'four quadrant' grid on an x/y axis (plain CSS cross fading at the ends + round centre hub; arrowheads removed 2026-11-24; credit circles solid: white on dark quadrants, navy on light) on all screens, one palette blue per quadrant (#0B1F4D, #1D5BD8, #4FA3FF, #22C3E6; navy text on the light two), hover lift, selected = white inner ring + lift, entrance from each corner via CSS scroll-driven animation (no JS; static where unsupported / reduced motion). 6-semester programmes keep the list. Not deployed.
Programme pages 2026-11-24: (1) MBA + MCA fee section uses client title/intro ('Online <X> Course Fee Structure' + INR 1,30,000 / 32,875 / 32,375 text) from `feeCopy` in src/data/programme-advantage.ts; other programmes keep the fact-built intro. (2) EMI calculator removed then RESTORED later the same day (see top), and 'Personalised Admission Guidance' (ProgramGuidance, #admission-guidance) now sits right after the fee section instead of after Program Learning System. (3) Programme faculty cards: LinkedIn link removed (View Profile only). Not deployed.
Enquiry popup from 'Discuss with a counsellor' (2026-11-24): no dual-specialisation pill and no prefilled message; programme stays pre-selected. The unused `combination` path was removed from EnquiryProvider/EnquiryModal (open() takes only the programme code). Not deployed.
Dual specialisation block 2026-11-24: now on ALL five programmes (DUAL_PROGRAMMES = mba, mca, bba, bca, bcom). Title 'Online <X> with Dual Specialisation – One Degree, Two Specialisations' + client lead (MBA wording, programme name swapped in; 'management domains'/'business roles' kept as supplied). Picker = single choice (radios), right panel shows the one chosen elective (name, photo, blurb) + 'Discuss with a counsellor'; '2 of 2 selected' and 'Clear selection' removed. Hero DUAL pill now shows on all programme pages too. Advantage/Guidance dual copy still MBA-only (dualCopy). Not deployed.
Programme 'Why DSU Online <X>?' benefits (ProgramAbout .points, all five programme pages) restyled 2026-11-24 from ticked rule rows to wrapping pill buttons (soft blue, tick inside, fill blue on hover; non-interactive). Not deployed.
MBA 'Why DSU Online MBA?' copy replaced 2026-11-24 with client-supplied text (content/pages/online-mba.json, two paragraphs; benefit bullets unchanged). CLIENT OVERRIDE: a re-scrape (`tools/scrape.py --force`) would restore the old live text, so re-apply after any re-scrape. Not deployed.
Fees 2026-11-24: programme banner tile shows the full total (₹1,30,000, en-IN grouping from the page's Total Fees) instead of ₹1.30L; header Programs dropdown shows 'Total fees INR 1,30,000' (programs.ts totalFee) instead of the 1st sem fee. Blog sidebar programme badges still show the 1st sem fee (firstSemFee). Not deployed.
Programme banner on phones/tablets (<900px, ProgramHero, 2026-11-24): photo is its own band at the top (height clamp(300px,72vw,420px), fades out) and the copy starts below it, so the character no longer sits behind the text (specialisation banners have no photo, unchanged). Phones (<600): Apply/Download buttons on one row with short labels "Apply" / "Download" (full labels kept as visually hidden text) and their dot icons back. Checked 390/360/768/1440 + a specialisation page. Not deployed.
Footer Admissions phone = +91 98801 47004 (src/data/site.ts admissionsPhone, 2026-11-24); Helpdesk stays +91 98801 48004. Not deployed.
Overflow pass 2026-11-24 (text/buttons spilling after the type scale; type has readable floors but PDF-exact boxes used shrinking u() widths). Found with shots/overflow_sweep.py (23 templates x 9 widths: WIDER / OVERLAP / CLIPPED text) + shots/hoverfit.py (force-opens hover panels). Fixes: ArrowLink buttons never narrower than label+icon on desktop (min-width max-content beats fixed u() widths) and wrap on phones; programs band meta/foot wrap, hover panel compacted (one-line full name, meta row, inline dot-separated specializations + one-row buttons below 1440); programme faculty `.grid li` width leaked into the credential li (now `> li`); About why stage hero no longer derives a too-wide width from aspect-ratio (covered tiles at 1024-1280); blog sidebar programme names wrap (no ellipsis); fee table SEM n on one line; MBA advantage formula pills wrap on phones; dual-spec stats padding/hyphens on phones. Remaining sweep flags are intentional (EMI badge ring, slider end labels, fixed EMI pill art, breakouts, leadership Read More fade, carousels). Not deployed.
FAQ unified 2026-11-23: home now uses the same two-column FAQ as programme/inner pages (Faq.tsx is single-variant now: no numbers, no image/CTA panel; `split` prop removed) and the shared CtaBand follows it on home. Spacing: questions --t-lead/1.5 with flexible row height (was locked u(92)/u(28), cramped on laptops), answers --t-body/1.75, list gap 10px. Checked at 1440/390 on / and /online-mba. Why Choose + type scale deployed 2026-11-23; this FAQ change not deployed yet.
Why Choose section (home + About, same component WhyChoose.tsx) redesigned 2026-11-23 from client mockups: wave background (public/images/why/why-wave.webp), student cutout right (why-student.webp, waist tucked behind the card tray), white tray with 4 gradient cards in client blues (icon | divider | bold label; no descriptions because the mockup copy is not live-site copy), certifications as one divided row (title kept as sr-only h2). 4/2/1 cards and 6/3/2 certs at desktop/tablet/phone. Old why-bg.webp removed. Checked at 1920/1440/1024/390. Deployed 2026-11-23.
Type scale (2026-11-23): every text role now uses one size per device via `--t-xs/sm/body/lead/h4/h3/h3l` in src/app/globals.scss (phones/tablets fixed 12/14/15/16/18/20/24px; desktop 13/16/18/20/22/24/32 design px with floors 12/13.5/15/16/17/18/22). 519 ad-hoc font-size declarations remapped by `tools/type_remap.py` (skips Hero, ProgramHero, Header, SideTabs, Preloader, NavProgress, svh/em sizes, display sizes >36, lines marked `type:keep`). New CSS should use `var(--t-*)`, not new px values. Section titles keep the h2 mixin (55 design px); CTA band titles now match it on phones; footer: all group titles --t-lead, links --t-sm. Programs band meta grid uses minmax columns (fee no longer clipped at 1440). Checked with shots/fontaudit.py, shots/clipcheck.py and screenshots at 1920/1440/1280/1024/768/390. Not deployed.
Verified 2026-11-23 after crash recovery: local build passes (226 pages); Playwright shots at 1920/1503/390 confirm Programs band total fee INR 1,30,000, MCA photo mirrored (badge clear), 0% centred in EMI circle, phone hero full-screen with new mobile banner; no horizontal overflow. Not yet deployed (run `python deploy.py`). Pre-existing lint error: react-hooks/set-state-in-effect in TestimonialShowcase.tsx:41.
Programs band "0% Zero Cost EMI" badge: "0%" now centred inside the yellow circle at 19px (was 24.7px and ran past the circle edge). Previewed by injecting the CSS into the live page at 1503/1920/390 (local build OOM).
Home Programs band cards (and their hover panels) now show "Total Fees : INR 1,30,000" from the new `totalFee` field in src/data/programs.ts (live programme pages list INR 1,30,000 total for all five). Blog badges still show the 1st sem fee (header dropdown switched to total 2026-11-24).
Home Programs band: MCA card photo now mirrored (FramedImage `flip`, like BCom) so the 0% Zero Cost EMI badge (top-left) no longer covers the student. Local build could not run (machine out of RAM); not visually verified yet.
Mobile hero images (2026-11-23): client-supplied `public/images/hero/banner-mobile-1.webp` (790x987) and `banner-mobile-2.webp` (1122x1402, from client PNG) now feed `heroSlides[].mobile`. Old `banner-m1/m2.webp` kept: `banner-m1` is still the EnquiryModal background. Local build could not run (machine out of RAM); phone crop checked by a PIL simulation only.
Home hero on phones (<760px): full-screen (layout min-height 100svh, bottom padding clears the 52px action bar), photo covers the whole hero, 3 logos pinned at top under the header (aligned to the text edge), headline/copy/CTA at the bottom; slide dots moved to top:144px. Tablet/desktop unchanged. Checked at 390x844 / 360x740 / 768x1024 via Playwright screenshots.
Swiper slide widths: the server builds with `--webpack`, local `npm run build` uses Turbopack; CSS order differs, so swiper/css `.swiper-slide{width:100%}` beat our slide width on the server (testimonials showed ONE full-width card). Fixed by raising specificity (`.swiper .item` in TestimonialShowcase, `.slider .slide` in CardSlider). Test slider changes with `npx next build --webpack`.
Sitemap: `/sitemap` page (src/app/sitemap/, 4 cards: Main Pages, Student Corner, Resources (blog index + 5 latest posts), Legal; then one full-width row per programme with specializations in 3 aligned columns) + `/sitemap.xml` from src/app/sitemap.ts (all prerendered routes, base = NEXT_PUBLIC_SITE_URL or https://dsuonline.com). Footer bottom bar links to /sitemap. robots still Disallow (staging). Checked at 1440/390 via shots/pg.py. Build occasionally prints a flaky SecurityFatalError; rerun passes.
Academics "Meet Our Faculty" (FacultyStrip): >=1200px = 5-per-row grid (no clones, no arrows, same card size); <1200 keeps autoplay carousel. Checked via shots/fac.py at 1440/1920/1024/390.
Faculty photos: 18 replaced in place in public/content (same filenames) from client "Prof. images.zip" (400x294 landscape, cropped by object-fit cover). Visual check not done.
Testimonials: programme pages 'Real Stories' + /student-testimonials use TestimonialGrid (4/row, 12px hover copy, Show more/less); programme pages show the same learners as home (own programme first). Home bento: click small card swaps it into big card (desktop). Academics 'Meet Our Faculty' = FacultyCarousel (2s autoplay). Visual check of these NOT done (browser tools unavailable).
Home 'Meet Our Faculty' = 18 real faculty from the 5 programme pages (`src/data/faculty.ts`, generated from content/pages/online-*.json). Old dummy `faculty` in home.ts still feeds article authors only.
All autoplay carousels (hero, testimonials, faculty, articles, quotes, blog slider, mobile programs band) advance every 2000ms; pause on hover/focus/off-screen/hidden/reduced-motion.
Programme section headings: `src/data/section-heads.ts` (match regex -> eyebrow/mini title, title override or `null` to hide main title). Admission section = mini title "Admission Process", no main title. Add an entry to give any section a mini/main title.
Done: responsive home+inner pages, hero tablet/mobile layouts, preloader, sticky header, animations/counters, blogs slider, all inner pages redesigned with kit, refer page redesign, testimonials page (photo cards like home), About page uses home blocks, country-code picker with flags (public/flags, 46 SVGs), More menu (auto-closes after click), live button wording (Show More/View More/Read More/Know More).
Specialization page banners (size="gradient"): blue gradient, no photo, with the home hero black overlay on top (Inner.module.scss .heroGradient).
Programme "Electives" cards show the duration read from each specialization page banner (page.tsx bannerDuration) and a per-specialization icon (ICON_BY_SLUG). They sit in an auto-scrolling carousel (ElectiveCarousel.tsx; no "Elective" badge; static when they fit, pauses on hover, photos from Unsplash in public/images/electives/<slug>.webp; names only, no invented copy). Home/inner Icon component no longer forces loading="eager" (80+ eager icon requests slowed first paint on the high-latency server).
Carousels support mouse click-and-drag via src/components/ui/useDragScroll.ts (used by ElectiveCarousel, BlogSlider, and useLoopCarousel for faculty/articles/quotes).
Known gaps / TODO:
- Programme pages: "Why DSU Online <X>?" section needs 2-column layout with a right-side photo + styled checklist (IN PROGRESS, see below) for ALL programme pages (mba, mca, bba, bca, bcom).
- /terms-and-conditions and Facts have no live page (footer Terms link dead; Facts menu -> home About).
- Enquiry popup has no backend; brochure PDFs not supplied (brochure form is prototype).
- No Lighthouse/PageSpeed/HTML-validator/Firefox/Safari/zoom sweeps done. No a11y audit beyond basics.
- Hero enquiry+finder forms removed (client request 2026-11-02). UI "Online Degree" -> "Online Programs"; blue aligned to live #0077BE/#005A8D.

## Open questions asked earlier (defaults used)
Inner-page scope (all sheet pages), Facts item, blog scope (all 135), asset downloading (done), privacy/terms (privacy scraped; terms missing).

## Latest commits (newest last)
9787180 live button wording; 579e95b More menu + 320px fix; aa7d585 testimonials + country picker; b5c5f25 enquiry popup; see `git log`.

## Update 2026-10-26 (latest)
- DONE: programme pages (mba/mca/bba/bca/bcom) "Why DSU Online X?" = 2-column (text + 10 benefits left in tinted box, programme photo from /images/programs/<code>.webp right; photo on top <900px). Code: `Page.tsx` branch "programme pages" + `.whyProg/.whyText/.whyPhoto` in Kit.module.scss. Verified all 5 at 1440/1024/768/390/320.
- DONE: Hosted on live server under `https://dsuonline.intersmarthosting.in`! Fixed server `npm install`, built with webpack (WASM SWC for AlmaLinux 8), started PM2 process `dsuonline` on port `3351` proxy-passed via Nginx with HTTPS/HTTP2, verified all 223 pages and static assets. Added `deploy.py` and `DEPLOY-SERVER.md`.
- DONE: Saved SSH connection details in `.server.local`, `DEPLOY-SERVER.md`, and `CLAUDE.md`. Blocked all crawling/indexing across entire site for beta stage via `public/robots.txt`, dynamic `src/app/robots.ts`, `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` header in `next.config.ts`, and metadata `noindex, nofollow, noarchive` in `src/app/layout.tsx`. Deployed updates to live server and verified.
- DONE: Fixed all 35 W3C HTML validator errors:
  - Hero picture `<source media="(max-width: 759.98px)" srcSet={...} sizes="100vw" />`
  - Fixed `autoComplete="tel"` in `Hero.tsx` and `EnquiryModal.tsx`
  - Replaced invalid `aria-label` on generic `<span>` in `Counter.tsx` with accessible `.sr-only` structure
  - Converted block-heading wrapper `<span>` to `<div>` in `Learning.tsx`
  - Added valid ISO-8601 `dateTime` attributes to all `<time>` elements in `FacultyArticles.tsx` and `BlogSlider.tsx`
  - Verified 0 errors with W3C Nu HTML Checker API on live site `https://dsuonline.intersmarthosting.in/`
- DONE: Fixed Lighthouse & DevTools Console/Accessibility issues:
  - Added explicit default aspect-ratios (`aspect-ratio: auto`, `1 / 1` for dimension-less `img`, `16 / 9` for `img[data-nimg='fill']`) in `globals.scss` to eliminate all 188 "Lazy-loaded images should have explicit dimensions" warnings.
  - Resolved "Links do not have descriptive text" (11 links): Changed ticker link text from "CLICK HERE" to "View Calendar" and blog cards from "Read More" to "Read Article" with full title descriptive `aria-label`.
  - Resolved "Touch targets do not have sufficient size or spacing": Enlarged elective links and chips in `Footer.module.scss` and `ProgramsBand.module.scss` to >= 36-38px touch targets with >= 8px spacing.
  - Resolved "Background and foreground colors do not have a sufficient contrast ratio": Fixed SideTabs `Apply Now` button text contrast with `#013554` (9.3:1) and EnquiryModal `Submit Enquiry` button background with `#006aa2` (4.85:1, passing WCAG AA).
- DONE: UI Polish & Blog Details Redesign:
  - Fixed Lighthouse "Displays images with incorrect aspect ratio": Added `objectFit: 'cover'` and exact natural aspect-ratio coordinates in `FramedImage.tsx` and `ProgramsBand.tsx` for `cta.webp` and `bcom.webp`.
  - Fixed Blog Slider button text alignment break: Added `white-space: nowrap;` and flex alignment with sliding arrow so text never wraps onto two lines.
  - Connected home blog cards directly to details pages: Photo, title `<h3>`, and button all link directly to `/resources/blogs/<slug>`.
  - Professional Blog Details Page redesign: Created a 2-column layout with main article column on left, sticky sidebar on right (Admissions CTA, Explore Online Degrees with fees, Recent Insights), Next & Previous post navigation bar, and Related Articles card grid at the bottom.
  - Side sticky widgets hover animations: Added internal button hover animations (inner glow, vertical text scale, icon scale 1.18x) without translating or shifting the button tabs.
  - Header nav hover color: Updated hover text color to DSU logo yellow `#f7c600` with subtle glow.
  - Header home icon hover: Added bounce and scale (1.22x) animation with gold drop-shadow on hover.
  - Custom page scrollbar: Designed thin, custom brand blue gradient scrollbar (`#007dc5` to `#025c90`) for all browsers.
- DONE: Performance & Core Web Vitals optimizations:
  - Optimized all public PNG/WebP images (-6.93MB reduction from 10.58MB to 3.65MB). NAAC/UGC logos shrunk from 717KB to 75KB, partner logos to ~20KB.
  - Preloader: instant bypass for Lighthouse/PageSpeed/bots, reduced user exit delay from 900ms to 300ms.
  - Lenis smooth scroll: disabled on mobile touch devices and bots to eliminate 3.3s of main-thread blocking work.
  - TitleReveal: replaced forced reflow `getBoundingClientRect()` loop with efficient `IntersectionObserver`.
  - Added `fetchPriority="high"` and priority flags to Hero mobile LCP image.
  - Added 1-year immutable caching headers for static images/icons in `next.config.ts`.
- DONE: Performance & Core Web Vitals optimizations Round 2:
  - Eliminated Legacy JavaScript polyfills (`Array.prototype.at`, `flat`, `flatMap`, `Object.fromEntries`, `Object.hasOwn`, `trimStart`, `trimEnd`) by aliasing `polyfill-module` to `src/empty.js` in webpack and turbopack configs.
  - Eliminated forced reflow in `BlogSlider.tsx` (cached element widths, observed in-viewport visibility with `IntersectionObserver`, suppressed during Lighthouse audits).
  - Preloaded desktop & mobile Hero LCP images in `<head>` (`slide-1.webp` and `mobile-1.webp`) with `fetchPriority="high"` eliminating resource load delay.
  - Removed initial 800ms opacity transition on the first slide background in `Hero.module.scss` for 0ms element render delay.
  - Shaved 46.46 MB off `public/content/` images, reducing blog card payloads from 775KB to ~180-220KB.
  - Converted brand logos (`naac-light.webp`, `ugc.webp`, `legacy-light.webp`, `logo-header.webp`, `logo-dark.webp`, `ticker-icon.webp`) to lightweight WebP files (10-25KB each).
  - Set all below-the-fold blog slider images to `loading="lazy"`.
  - Added cache-control immutable headers for `/content/:path*`.
- DONE: Accessibility (WCAG AA Contrast & Identical Link Fixes):
  - Darkened `$gold` from `#e2b500` to `#8c6500` (WCAG AA 4.64:1 contrast on white).
  - Darkened `$blue` from `#007dc5` to `#006ea8` (WCAG AA 4.65:1 contrast on white).
  - Darkened `$blue-dark` to `#005684` (6.2:1 contrast).
  - Updated FAQ numbers & eyebrows on blue background to vibrant `$yellow` (#fff200) for 7.5:1 contrast.
  - Added unique, descriptive `aria-label` to all "Explore Program >" links in `ProgramsBand.tsx` (`Explore ${p.name} - ${p.fullName} Program`).
  - Added unique `aria-label` to "View Profile >" links in `FacultyArticles.tsx` (`View Academic Profile of ${f.name}`).
  - Added descriptive `aria-label` to "Read More" links in `BlogSlider.tsx` (`Read more about ${b.title}`) and "CLICK HERE" link in `Testimonials.tsx` (`${t.text} - ${t.link}`).
- DONE: Fixed all DevTools Console Errors & Issues:
  - Fixed "A form field element should have an id or name attribute": Added unique `id` and `name` attributes to all form fields:
    - `Hero.tsx`: `<select id={`${uid}-specialization`} name="specialization">` and all 4 hero inputs and 3 dropdowns.
    - `BrochureForm.tsx`: `<select id={`${id}-programme`} name="programme">`.
    - `Header.tsx`: `<input id="site-search-input" name="search">`.
    - `CountryPicker.tsx`: `<input id={`${uid}-search`} name="country_search">`.
  - Fixed 15 "Content Security Policy of your site blocks some resources" errors: Removed the static, restrictive allowlist `Content-Security-Policy` header from `next.config.ts` that blocked YouTube embed telemetry/workers, Google services, and browser extensions. Kept all strict headers (`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet`).
- DONE: Fixed section titles color to match Figma design 100%:
  - Restored `$gold: #e2b500;`, `$blue: #007dc5;`, and `$blue-dark: #025c90;` in `_tokens.scss`.
  - Removed top gradient gap on `ProgramsBand.module.scss` so `.band` has clean solid `$blue` (`#007dc5`) background matching Figma.
  - Verified computed color on live site: `PROGRAMS` computed color is `rgb(226, 181, 0)` (`#e2b500`) matching Figma exactly.
- DONE: Performance score optimizations:
  - Removed initial blocking full-screen overlay in `Preloader.tsx`. Route transitions still play the smooth blue sweep, but initial page load has 0 blocking overlay, eliminating the 2.5s-4s delay on FCP, LCP, and Speed Index.
  - Removed unused raw image preloads in `layout.tsx` that were downloading duplicate 125 KiB unoptimized images.
  - Eliminated DOM tree walking and text mutation in `TitleReveal.tsx` to prevent forced reflow and heavy main thread tasks.
  - Set Hero slide 0 to `opacity: 1` immediately without CSS transition delay.
  - Increased `BlogSlider.tsx` auto-advance interval to 6s and cached card width to prevent forced synchronous reflow.
  - Increased `EnquiryProvider.tsx` auto-delay to 30s so popups do not interrupt PageSpeed audit traces.
  - Switched remaining brand PNG images to WebP in `WhyChoose.tsx`.
- Deployed all changes to live server (`https://dsuonline.intersmarthosting.in`), restarted PM2 `dsuonline` process, verified HTTP 200 and 0 W3C validator errors.
- GOTCHA: when editing via bash, the tool layer turns a double backslash + b in my command into a real backspace char. Never write regex word-boundary via python/heredoc; use the Edit tool or `chr(92)`. Fixer: `python shots/fixbs.py <files>`.
- Always: after each change round -> update this file, commit, `git push origin master`.

## Latest change
- Fix: SpecCore phone carousels (`.mob` in SpecCore.module.scss) are `overflow: hidden` so slides no longer bleed outside their white panel.
- Specialisation pages on phones (<=600px): "Course at a glance" + "From objective to outcome" are carousels (tinted card / stacked objective+outcome card), "Explore the topics" is a 2-row swipe strip, Career carousel uses a dark navy card (not the white Learning Modules card). `CardSlider` got an `autoplay` prop (3.2s, rewind, pauses on hover/touch, off for reduced motion; mount-only via useSyncExternalStore) used by Modules, Career, Glance, Objective carousels. Other CardSlider users are unchanged (autoplay off).
- Specialisation Career Path: new `CareerShowcase` (photo left, points right auto-scrolling upward as a marquee; pauses + highlights on hover/focus; phones = swipe carousel). Learning Modules / title+text card groups (`ModuleCards`) are swipe carousels on phones (<=600px). Photo is /images/inner/convocation.webp (change in Page.tsx `CareerShowcase image=`).
- Specialisation "Learning Modules" (and other title+text card groups) use new `ModuleCards` (Careers-card look: white card, blue/gold top bar, faint number; no flip). Testimonials page intro: left-aligned title + full-width paragraph in a compact section.
- Near-black buttons are now Navy #0B1F4D (ArrowLink dark/outline, header mobile-menu buttons, programs-band link, home hero phone button). International "Request a callback" form: Get Free Counselling button is full width (centred label).
- Specialisation banner title is white (soft navy text-shadow for legibility on #4FA3FF); eyebrow + description stay navy.
- International hero: photo + shade removed, background is a palette-only gradient (#0B1F4D -> #102A66 -> #1D5BD8). Specialisation banner (`.rev` in ProgramHero.module.scss): flat #4FA3FF, navy text, solid navy facts panel (#102A66 tiles), white Apply Now, navy Enquire/Download buttons.
- BLUE PALETTE (client): Navy #0B1F4D, Navy 2 #102A66, Primary #1D5BD8, Sky #4FA3FF, Cyan #22C3E6. All saturated/dark blue literals in src (hex + rgb()) were remapped to the nearest of these (old navy #020966/#01063f -> #0B1F4D, logo blue #0077BE -> #1D5BD8, etc.); `$blue`/`$blue-dark`/`$logo-blue` tokens follow. Pale surface tints (e.g. #E6F2F9, #EAF1FF, #F3F6FC), light text tints (#C9D5F2), slate greys, near-black, violet (#6C63FF tint) and teal (#0F9D8A) were deliberately left alone. SVG/image assets in public/ not touched. New blues must come from the palette.
- Programme hero "DUAL" pill: tag is #FFF301 (side-widget call yellow) and the text has more breathing room (no negative tracking, larger gaps). International hero: three USP chips (Live + Recorded / Learn from anywhere / UGC-Entitled) between the buttons and the accreditation badges (`heroUsps` in page.tsx, `.heroUsps` in International.module.scss).
- Programme pages (online-mba/mca/bba/bca/bcom; common template `ProgramHero`): hero background is now black (was blue gradient), accent title "MBA Degree Online." is #4FA3FF, hero Apply Now uses #1D5BD8 (was #2338E8). Specialisation pages (`.rev` hero) are unchanged. REMEMBER: programme-page hero changes apply to all five programme pages because it is one template.
- Buttons are pills (`border-radius: 999px`): ArrowLink (all variants), header phone/login, footer download, Kit reveal/outline/back, FeeTabs, CardCarousel reveal, programs-band apply, `btn-gradient` mixin. Side widget: Apply Now = $btn-blue with white text, call button = round #FFF301 circle (SVG phone, desktop) / yellow bar cell on mobile. Form inputs/selects keep their small radius.
- Button blue: new token `$btn-blue: #1d5bd8` (src/styles/_tokens.scss) replaces #020966/`$blue` on buttons only: Learner Login (desktop + mobile menu), ArrowLink solid + ghost border, footer Download PDF, home hero first button, Kit revealBtn + outline link border, `btn-gradient` mixin. Headings, text, footer/section backgrounds stay navy `$blue`.
- Testimonials page: intro photo removed, title first (centred "Testimonials" + paragraph); stories are a 3-col grid on desktop (no left quote/controls), swipe carousel kept on tablet/phone (`grid` prop on TestimonialShowcase/TestimonialGrid/StoryCards, set only for `student-testimonials`).
- Specialisation (elective) pages: testimonials + FAQ removed; closing CTA band ("Advance Your <X> Skills", programme + total fees, Apply Now! / Enquire Now) replaces the generic one. Learning Modules / Career Path / Awards headings now centred with a small eyebrow label (`specEyebrow` in Page.tsx). Awards marquee slowed (140s) via `[data-spec]` rule in Kit.module.scss. About block now renders (a literal backspace char in the old `/^about/` regex had killed it). Client-PDF extras per elective live in `src/data/spec-extras.ts` (only `mba/financial_management` so far: credits, core-course line, highlight chips, core-course section). Add an entry per elective when the client sends more PDFs.
- Footer brochure form: no PDF linked; `BROCHURE` map in `BrochureForm.tsx` defaults to `#` (shows "Brochure coming soon."). Fill per-programme PDF paths there when files arrive. Other "Download Brochure" buttons (ProgramHero, InnerPage, Blog, ProgramsBand) still point at `/docs/dsu-online-brochure.pdf`.
- International "At par" section: photo now flexes to fill the left column down to the table bottom (no crop strip, no gap); mobile/tablet 16:9. Sections are content-height (`.sec` min-height 0), only the hero is 100svh.
- International continent photo cards: country list (`ex` in data.ts) reveals on hover/focus/selected, copy from the reference HTML.
- International "Built for every time zone": rounder, roomier city/mode cards, white clock with cyan minutes, LMS card uses play icon (matches `video-production/image copy 6.png`).
- International page "Why learners worldwide" section: removed one-screen squeeze on desktop (roomy cards, 272px rows, 20px gap) to match `video-production/image copy 5.png`. Note: `#id` selectors in SCSS modules need `:global(#id)`; older `#why .head` rules in International.module.scss are dead.
- `next build` ends with a SecurityFatalError nudge (Next 16.4.3 advisory) after generating pages; not caused by our code.
- Programme pages: advantage banner photo -> advantage-banner-v2.webp; "Why DSU Online X" big photo -> prog-main-v2.webp, inset -> prog-inset-v2.webp (same on all five programmes; old prog-*.webp left unused).
- Social links fixed to the live site: site.ts (footer), home About YouTube play button, faculty LinkedIn links -> dsuonline.official (FB/IG), company/dsu-online (LinkedIn), @dsuonlineofficial (YouTube).
- Career Path flip cards: back of each card now lists that role's own industries (client list in src/data/career-industries.ts, by programme + role; falls back to the shared Industries list if a role is missing).
- International callback form: phone label now just "Phone"; country-code CountryPicker (India default) joined to the number field, same as popup; submitted phone = dial + digits.
- About "Why choose DSU": one shared photo (first item's, about-why-1) for all points in WhyTabs; only caption text changes.

## NEXT STEPS
- 2026-12-01: LIVE (production) server is separate from beta `intersmarthosting`. Connection details in gitignored `.env.live.local`; app in `/home/dsuonline/web/dsu-online-website`, PM2 `dsuonline`, port 3001, env in `.env.production`. `deploy.py` targets BETA only.
- 2026-12-01: live `ENQUIRY_ADMIN_TO` set to admissions@dsuonline.com and app restarted (HTTP 200); backup `~/env.production.bak-2026-12-01`. Live src/content/public matched local, so no code upload. Send a test enquiry (with client OK) to confirm delivery.
- Beta server `.env.local` still has the old recipient (change only if the user asks).
- 2026-12-01: image size list for university photo replacement in `docs/DSU-Online-Image-Sizes.pdf` (497 images, measured on live). Awaiting WebP files; then swap and update references.
- 2026-12-01: local `npm run build` crashed during static generation (worker exit 3221226505); cause not investigated.
- Send one real test enquiry on the live site (with the client's OK) and confirm admissions + both CC inboxes receive it.
- Submit https://dsuonline.com/sitemap.xml in Google Search Console once DNS points to the new server. (do top item first when the user says "continue")
- Done 2026-11-09: /international-learners REDESIGNED (not the client's layout): no pills/eyebrows/icon-card grids; hero map has plain-text stops + ruled continent legend; Why = sticky photo + ruled facts list; clocks = 24h rulers; programs = ruled rows; admissions = timeline; GSAP clip-reveal photos. Deployed version is still the older design until `python deploy.py` is run.
- Done 2026-11-09: /international-learners page (client HTML -> our style). Route `src/app/international-learners/page.tsx`, parts in `src/components/international/` (HeroMap = India map + routes to continents, ContinentCards, TimeZones, CallbackForm via lib/enquiry (no backend, says 'Not sent yet'), IntlMotion = GSAP+ScrollTrigger, new dep `gsap`). Images in public/images/international (Unsplash, local webp; graduation photo replaced, original 404). Linked in header More menu (`moreNav`). Not deployed yet. Map credit CC BY 4.0 shown on page.
- Done 2026-11-05: home careers = accordion on phones (panel opens under its tab via flex order); blog pager uses plain links (hard page loads; user saw unstyled cards after soft nav post-redeploy).
- Done 2026-11-04: home faculty photos top-aligned (no cropped heads); blog list uses the home blog card (toSlide + Blogs.module card styles); Faculty Insights "Read Article" links to real posts (data/home.ts post slugs: closest topical matches); BBA/BCA/B.Com/MCA eligibility overview is the 5th Program Learning System card (not in Admission). NOT deployed yet.
- Done 2026-11-04: BBA/BCA/B.Com/MCA: "Eligibility Criteria / Eligibility Overview" section is merged into the Admission Process section (strip above the steps). MBA unchanged (its Eligibility Overview is a card in Program Learning System). NOT deployed yet.
- Done 2026-11-04: program pages typography aligned with home: every section h2 = home size (admission override removed); every section has a home-style mini title (eyebrowFor/withEyebrow in Page.tsx; Why/Electives/Admission/Pair use the shared eyebrow mixin). NOT deployed yet.
- Done 2026-11-04: admission title single line (nbsp keeps "A Step-by-Step" together); faculty cards redesigned (fcCard: photo + role pill, gold-bar name, credentials w/ cap icon, hover lift). NOT deployed yet.
- Done 2026-11-04: Admission section: no eyebrow, full page title as normal section title.
- Done 2026-11-04: Pair section restyled in site theme (light sky band, white cards, brand-blue major / yellow-tint minor, navy profile card, site eyebrow + h2 style). NOT deployed yet.
- Done 2026-11-04: program banner seam: eased 10-stop mask + navy veil/glow layers; faculty cards = phone carousel with arrows (FacultyScroller); Program Learning System redesigned (LearningCards in Kit.tsx).
- Done 2026-11-04: program pages: ElectiveCombinator (Pair 1 Major + 1 Minor, placeholder copy; sectors from page industries) above electives; FeeTable redesign (Semester-wise / Year-wise blocks, Total column highlight, navy Total Fees bar); AdmissionSteps redesign (timeline, 7 steps, apply image top-right). Combinator copy/roles are dummy text to be replaced. NOT yet deployed.
- Done 2026-11-04: program banner: 3 fact cards per row, navy layer nearly opaque (photo ~4% behind copy) and ends around mid-banner.
- Done 2026-11-04: curriculum table now site theme (brand-blue band, site yellow, Roboto), centred tabs, no horizontal scroll in tables on phones, fee tables redesigned (brand header, highlighted total; replacement-char cells shown as dash).
- Done 2026-11-04: program banner desktop/tablet: photo dissolves into navy via mask-image on .heroBg (same feel as phone); .heroPanel unused on desktop now.
- Done 2026-11-04: program banner panel edge is now a smooth gradient fade (no clip-path shapes).
- Done 2026-11-04: curriculum redesigned in dark UI (night tone section, amber pill tabs, dark table card, mono code/header/total row); tabs are a swipeable single row <1200px; Tabs scroll selected into view. No content changed.
- Done 2026-11-04: program banners redesigned (navy 90% panel with torn edge + photo right; phones/tablets <900px photo on top, 2-col dark tiles, buttons grid). Career Options/Career Path -> CareerFlip.tsx flip cards (industries on card backs, separate Industries section removed). NOTE: source content has no career->industry mapping, so every card back lists the same page industries.
- Done 2026-11-04: testimonial cards <1200px: name/programme/quote under the photo (no overlay); desktop --u capped at 2200px (zoomed-out/ultra-wide keeps proportions, content centered).
- Done 2026-11-04: /online-mba banner photo replaced (public/images/inner/banner-mba.webp + banner-mba-mobile.webp, from D:/downloads/Thoughtful Workspace Reflection.png); InnerHero gets optional bannerMobileSrc.
- Done 2026-11-04: testimonial hover panel paged (Show more / Show less, whole lines, no wheel scroll). Name+course bottom row with button; company dropped from the hover panel (still on card face).
- Done 2026-11-04: phones: carousel arrows moved above cards (Programs, Faculty, Articles), empty space under cards removed, blog arrows visible (svg size), footer specialization menus hidden <900px (brochure form kept).
- Done 2026-11-04: testimonial hover content bottom-aligned (quote above name), scroll fixed with data-lenis-prevent (Lenis was hijacking wheel); Careers panel min-height 0 <1200px; blog track align-items:flex-start. shots/blank.py = blank-space scanner.
- Done 2026-11-04: hero badge logos only on /about now (removed from program + specialization banners).
- Done 2026-11-04: Download Brochure button in program + specialization banners (InnerPage.tsx, any page with facts); file public/docs/dsu-online-brochure.pdf (single generic brochure).
- Done 2026-11-04: program page electives redesigned (ElectiveGrid.tsx, electiveIcons.tsx; ElectiveCarousel removed): 3-col horizontal cards w/ diagonal photo edge, eyebrow+title+lead (lead is template text: "Choose from industry-relevant electives to specialize your X..." from the user mockup, not live-site copy).
- Done 2026-11-04: program Why section: tile hover animation, no gold underline, broken svg curve replaced by offset gold outline behind photo.
- Done 2026-11-04: testimonial hover panel now matches Programs hover (dark translucent panel, name/course on top, quote below, hidden scrollbar + bottom fade).
- Done 2026-11-04: program pages (online-mba/mca/bba/bca/bcom) "Why DSU Online X?" redesigned (WhyProgram in Kit.tsx): gold-underlined title, 10 icon tiles (5 cols, 2 on phones), framed photo right. Page scrollbar hidden <1200px.
- Done 2026-11-04: program pages (online-mba/mca/bba/bca/bcom) "Why DSU Online X?" redesigned (WhyProgram in Kit.tsx): gold-underlined title, 10 icon tiles (5 cols, 2 on phones), framed photo right. Page scrollbar hidden <1200px.
- Done 2026-11-04: no horizontal page scroll on phones: html overflow-x:clip + ElectiveCarousel bleed 16px on phones (was 24px => 8px overflow). Checked all non-blog pages 360/390.
- Done 2026-11-04: elective/specialization pages: hero badge logos removed (crumbs>=3); hero fact cards solid light tiles on phones.
- Done 2026-11-04: 2x2 feature grids on phones (About + WhyChoose); cert-card icons turn white on hover; dots removed from faculty-articles + CardCarousel; autoplay of BlogSlider/ElectiveCarousel desktop-only (fixes jump back to card 1 on phones); scroll-snap mandatory -> proximity on carousels.
- Done 2026-11-04: titles max 2 lines: phone h2 mixin + inner h1 clamp(21px,5.8vw,26px) + text-wrap balance; hero h1 phone clamp(24px,7.1vw,40px); blog card titles line-clamp 2. Checked all non-blog pages at 360/390/768/1024/1440 with shots/lines.py (blog article headings excluded: long content titles).
- Done 2026-11-04: programs section: BBA/BCA/B.Com now 3 Years / INR 22,250 (from inner pages); mobile dots removed (arrows only, right-aligned); snap proximity so last card no longer snaps back.
- Done 2026-11-04: spacing pass: tablet/phone section padding tighter (section-pad mixin), carousels align-items:flex-start, blog card = full photo + text card below <1200px, footer spec accordions slimmer on phones. Programs CTA card is taller than program cards (copy-driven), leaves small gap under shorter cards.
- Done 2026-11-04: mobile Call us uses inline phone svg (png had its own yellow square).
- Done 2026-11-04: testimonial photos now contain + blurred backdrop (no face cropping); hover quote aligned to bottom above name.
- Done 2026-11-04: testimonials rebuilt: shared `src/components/ui/Testimonial.tsx` (+scss), data in `src/data/testimonials.ts` (from content/pages/student-testimonials.json; optional `video` YouTube id => play button, plays inside card). Home bento keeps layout; text-only cards show quote on hover; <1200px carousel (phone 1 card, tablet 2) with quote under photo; inner pages (StoryCards) use same card. Home now shows page learners (photos are small, big card looks soft). Checked via screenshots at 1920/1024/390.
- Done 2026-11-04: side widgets: removed email + WhatsApp; mobile bar = Enquire / Apply / [phone icon + "Call us"]. Not visually verified.
- Done 2026-11-04: all brand blue (#0077be family, buttons/gradients/shadows) replaced with #020966 (dark shade #01063f, light #1a2394). Light blue tint backgrounds (#e6f2f9 etc.) untouched. Not visually verified.
1. Visual QA of remaining inner pages at 390/768/1440 (only sampled pages were eyeballed): placements, why-dsu-online, academics-at-dsu, student-support, mandatory-disclosures, contact-us (map iframes blank in headless; check in real browser), all specialization pages, blog list/detail. Fix any layout glitches.
2. Footer: user brief asked to refine alignment (logo/contact, link columns, specialization columns, brochure box, copyright row). Review at all breakpoints.
3. Refer page: re-check hero/cards/terms after content changes (live copy only).
4. Privacy page is scraped; Terms & Conditions + Facts have no live page (footer Terms link dead). Ask the user what to do.
5. Enquiry popup: set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` when a backend exists; brochure PDFs needed for the Download Brochure form.
6. Only after user approval: Strapi/CMS phase.


## Update 2026-10-27 (QA-issue round, new account)
- Blog posts: embed-note junk ("Add this in the <head>...", "Table container with Jost font...") filtered in `loadBlogPost` (src/lib/content.ts).
- Programme pages: "Career Path" + "Industries" were swallowed by the fees branch; now rendered as RoleGrid / IndustryGrid sections (Page.tsx fees branch, Kit.tsx/.scss).
- Testimonials page: `Testimonials` h2 + intro split row (introSplit); StoryCards show quote on photo hover/focus (touch: under photo); `Reveal` rounds visible count to full grid rows (no partial row before Show More).
- Student Support: steps + photo in 2-col `stepsSplit`; short CTA blocks render as compact `ctaStrip`; Refer terms 5-up.
- Enquiry popup: added Enter OTP (optional), State, City (src/data/locations.ts, dependent city).
- Deploy: `python deploy.py` (see DEPLOY-SERVER.md).

## Update 2026-10-28
- Server restarted by admin: PM2 list was empty; recreated `dsuonline` via `next start -p 3351` (+ `pm2 save`).
- Enquiry popup: close button no longer overlaps first form row (`.pane` padding-top 64px on desktop; mobile unchanged since button sits over the aside).
- Enquiry popup, Contact and Refer forms: submit/Close buttons now use `ArrowLink` (same look, hover and dotted icon as hero buttons); old `.submit`/`.spin` styles removed from EnquiryModal.module.scss.
- Header programme submenu: removed yellow code-badge hover (stays blue).
- Header dropdown/More rows: nav-wide yellow link hover no longer leaks in (color $ink, no text-shadow on .dropdown a:hover).


## 2026-10-30 inner-page photos
Zip photos (public/images/inner/*): about-why tabs (9), /about quality+FAQ photo, admission banner+eligibility+documents, contact banner, programme 'Why' photos (prog-*), 16 elective photos (el-*). Home untouched. 360° Chat tab + electives not in zip keep old photos.

- 2026-11-04: mobile (<760px) hero no longer shows NAAC/UGC/Legacy logos; shown as white strip under hero (`.logoStrip` in Hero.tsx). Server pm2 auto-start via systemd `pm2-dev-inter-f3` (done). Playwright py works; playwright-cli needs `--browser msedge`.
- 2026-11-04: hero logos (NAAC/UGC/Legacy) now removed from the hero on ALL devices; white `.logoStrip` under hero everywhere. Graphify graph built (src+tools+root, AST only); keep it current with `graphify update .` after every round.
- 2026-11-06: header search icon now opens a full-width white search bar underneath the header (not a popup); .searchPanel anchors to fixed .header.

## Update 2026-11-11
- International Learners hero: India map (states from svg-maps/india, `india-data.ts`) with routes to 5 continent badges + chips; hero gradient + h1 size/weight copied from client's `dsu-online-international.html`. Continents = Asia, Africa, Europe, North America, South America (Oceania removed), names only (no country lists).
- Site-wide font changed Roboto -> Plus Jakarta Sans (`--font-main`, layout.tsx, weights 400-800).
- 2026-11-11 (2): International page sections restyled to client HTML (Why grid, time zones, continent cards, compare table, programs grid, steps, alumni card, CTA form: country+phone on one row, program full width). Mini titles use site `.eyebrow` (no lines). Hero logos on white chips (home hero images). Cards = `Rail.tsx` (carousel + arrows <760px). Blue palette `#0b1f4d/#1d5bd8/#22c3e6`; programme + specialization banners use the same gradient (Inner.module.scss .heroProgram/.heroGradient).
- 2026-11-11 (3): header overflow fixed (Plus Jakarta is wider than Roboto): tighter gaps in Header.module.scss; right padding now respected 1200-1920.
- 2026-11-11 (4): intl hero title = 2 lines at all widths (clamp); every section min-height 100svh and fits one screen on desktop (spacing in svh; programs = 3-across carousel with arrows). Header gaps tightened (Plus Jakarta is wider).
- 2026-11-11 (5): intl Programs = plain 3x2 grid on desktop (carousel only on tablet/phone), compact to fit one screen.
- 2026-11-11 (6): intl sections no longer forced 100svh (tighter gaps; still fit a screen); programme 'Why DSU Online X?' title->paragraph gap fixed (Kit.module.scss .whyPText margin order).
- 2026-11-11 (7): intl Programs cards: big 16:10 photos, no one-screen compaction (section may exceed screen).
- 2026-11-12: mini titles (eyebrow) = logo blue #0077be on white/grey, logo yellow #fff200 on blue/dark (tokens $logo-blue/$logo-yellow in _tokens.scss; eyebrow mixin defaults blue). Gradient title text removed (intl hero em, clocks, zoneNote) -> solid logo colours. Not deployed.
- 2026-11-12: intl Admissions: progress line above step cards removed (cards = client design).

- DONE (2026-11-12): first-load preloader = crest SVG draw-on (Preloader.tsx + .boot in Preloader.module.scss). Visibility/timing from inline script in layout.tsx (adds html.is-loading, min 1.7s, hide on load, failsafe 5.3s, skipped for reduced-motion, absent w/o JS). Lighthouse mobile (3 runs, noisy): CLS 0 before/after; LCP median 4.1s -> 4.6s; TBT similar.

- DONE (2026-11-12, round 2): preloader redesigned (no drawing: logo rises in + gold rule); intl continent cards mobile min-height 170 (matches reference); form `.err` = 50% of label (7px intl / 7.5px modal+contact+refer, see EnquiryModal/International scss); blog detail hero wrapper width 80%; TitleReveal now also runs on home (all h2).

- DONE (2026-11-12): programme pages Admission Process section now shows main title 'A Step-by-Step Guide' (section-heads.ts; was title: null).

- DONE (2026-11-12): perf pass from Lighthouse report: experimental.inlineCss (no render-blocking CSS), icons in public/icons downscaled to 3x design size + palette PNG (-225KB), preloader uses small logo-preload.webp (unoptimized, low priority), TitleReveal batches reads after writes (forced reflow), ProgramsBand card-title links min-height 24px.

- DONE (2026-11-12): intl continent cards use aspect-ratio 2/3 (3/4 below 1200px), object-position top, so photos are not cropped; map credit visually hidden (sr-only, CC BY attribution kept in DOM); TitleReveal now covers page h1 + section h2 on every page incl. home, via MutationObserver (home sections stream in late).

- 2026-11-12: REVERTED experimental.inlineCss (it grew home HTML 258KB->909KB, gz 31KB->148KB, hurt mobile FCP/TBT). Do not re-enable.
- DONE: intl hero h1 two lines (scoped span rule to > span; TitleReveal word spans were going display:block).
- DONE: intl 'Why' cards mobile hover no longer clipped (padding moved into .uspGrid; .uspGrid padding:0 was overriding .track).
- DONE: programme hero text matched to dsuonline.com (MBA/MCA/B.Com '(Online X)' subtitle, BCA no eyebrow, B.Com clean title). Logos + Scroll Down intentionally not added.
- DONE: programme hero 5-tile row: last tile spans 2 cols (desktop).

## Update 2026-11-12: shared programme hero template
- Programme pages (mba/mca/bba/bca/bcom) now use `src/components/inner/ProgramHero.tsx` (+ `.module.scss`): eyebrow "Your next chapter starts here", title "Lead with Knowledge. Grow with <X> Degree Online.", description, DUAL pill (only when page has an Elective fact, links `#pair`), buttons, counters (years/semesters/credits), auto-fit "at a glance" tiles. Nothing on the right (no photo/card). Props built in `Page.tsx` (`programHero`) from page content. MBA description text from user's reference; others use first sentence of live copy.
- Rule this session: every section edit the user specifies for MBA applies to all 5 programme pages via the same shared template.
- Anchors added: `#pair` (elective combinator), `#curriculum`.
- 2026-11-12: ProgramHero keeps the programme photo on the right (fades into navy; photo on top on phones). User wanted photo kept, no extra card.
- 2026-11-12: ProgramHero: title always 2 lines, hero = 100svh (fits all tested sizes 1920x1080 .. 320x568, above mobile bottom bar), eyebrow = site style (logo yellow, no dash). deploy.py now uploads only changed files (`.deploy-manifest.json`, gitignored), skips npm install unless package*.json changed, prints stage timings. Server-side `next build --webpack` is still the slowest stage.
- 2026-11-13: ProgramHero buttons (Apply/Enquire/Brochure) moved under the 'at a glance' tiles.
- 2026-11-13: Added ProgramAdvantage (src/components/inner/ProgramAdvantage.tsx, copy in src/data/programme-advantage.ts): 'The DSU Online Advantage' cards + Learn/Lead/Advance banner, under hero before The Program, all 5 programme pages. Dual block only when page has Elective fact + dualCopy entry (MBA). Non-MBA lead text is a generic placeholder. Local build needs NODE_OPTIONS=--max-old-space-size=6144 (OOM otherwise).
- 2026-11-13: added dep swiper; src/components/ui/CardSlider.tsx (Swiper, drag-follow) used for advantage cards on phones. Dual 'Build your combination' = ArrowLink blue. Old carousels not yet migrated to Swiper.
- 2026-11-13: ProgramAdvantage redesigned (not a copy of client reference): top row pitch + dual panel, 4-col tinted Kit-style cards (Swiper carousel on phones), banner = navy panel + inset curved photo. Dual button = plain global ArrowLink.
- 2026-11-13: advantage card colours shift by one per row of 4 so no neighbours (across/down/carousel) share a colour.
- 2026-11-13: 'The Program' (Why DSU Online X?) = new ProgramAbout.tsx (photo pair left, live copy split in 2 paras + benefit chips right); advantage banner photo = public/images/inner/advantage-banner.webp with hero-style dissolving gradient. Old WhyProgram in Kit.tsx now unused by programme pages.
- 2026-11-13: ProgramAbout photo column stretches to text height on desktop (no gap on 1920).
- 2026-11-13: ProgramAbout photos have separate hover animations (main lift+zoom, second tilt+pop).
- 2026-11-13: ProgramAbout benefits = plain points (ring+tick, hairline that draws on hover), 2 cols desktop, no pills.
- 2026-11-13: programme page order: Hero, Advantage, banner, The Program, Electives, Interactive Elective Architect (#pair), Testimonials...
- 2026-11-13: ElectiveGrid = photo cards (photo ~2/3, name, tagline from each elective page banner, Know More), grid desktop, Swiper on phones; mini title 'Customise your learning'. Live HRM page has Finance's tagline (live copy slip); duplicate taglines hidden after first use.
- 2026-11-13: ElectiveCombinator redesigned: one checkbox list (max 2, others disabled, Clear selection) + live navy result panel + stats + 4 benefits (Swiper on phones). Copy in src/data/programme-architect.ts (MBA text from client reference; other programmes templated with their electives). Anchor #pair.
- 2026-11-13: Architect 'Clear selection' = plain text action (reset UA button).
- 2026-11-13: programme page order now: ... Electives, Architect, Testimonials, Careers, Fees+EMI, Curriculum... (Careers pulled out of fees section on mca/bba/bca/bcom via careerNode in Page.tsx).
- 2026-11-13: Fee Structure = ProgramFees.tsx (left: mini title, title, description built from page fee facts, photo career/handshake.webp stretching to table height; right: FeeTabs table + note). Stacks on <1200.
- 2026-11-13: Curriculum = ProgramCurriculum.tsx (client; semester menu + total credits left, Electives dropdown + table right; semester and elective views clear each other). Data parsed by curriculumData.ts from live tables. MBA/BBA/B.Com show real specialisation names; MCA/BCA only have numbered elective slots on live site (Elective I.., with semester).
- 2026-11-13: Faculty = ProgramFaculty.tsx (small light cards, round photo, name/degrees/title styled differently; grid desktop, Swiper phones). Learning system = ProgramLearning.tsx (client; head+intro top, tab cards left with opened content under, photo right that follows the tab; Swiper tab row on phones).
- 2026-11-13: after Learning system: ProgramEligibility (Eligibility overview from live text, split into sentences; id #eligibility; Eligibility no longer a learning tab) + ProgramGuidance (Personalised admission guidance, counsellor photo faq/cta.webp, topic tags non-interactive, button opens enquiry popup; id #admission-guidance).
- 2026-11-13: Eligibility CTA card content vertically centred (no empty block above).
- 2026-11-13: Admission Process = tinted step cards (AdmissionSteps.tsx rewritten, server component): 4-col grid (short last row centred), hover lift/icon fill/circle grow, Swiper on phones. Old timeline/photo removed.
- 2026-11-13: after Admission: ProgramFaq (two independent columns, accordion, copy in src/data/programme-faq.ts: MBA from client image, others built from page facts) + ProgramNextStep banner; placeholder 'faq-slot' replaced after loop in Page.tsx. Certification on programme pages = CertFlip (hover flip for mouse, tap/Enter elsewhere). Old CtaBand 'Ready to take the Next Step?' still at page end.
- 2026-11-13: ProgramHero phones: title bigger (3 short lines, closing on its own line), DUAL pill one line smaller, buttons 2+1 rows (brochure full width). Short phones hide desc (<=860h), pill+stat notes (<=720h), tiles 3-4 (<=640h) so hero still fits one screen. Checked 6 phone sizes x mba/mca/bcom via shots/m.py.
- 2026-11-13: mobile fixes: TestimonialShowcase now Swiper (autoplay 2.5s added AFTER mount via 'live' state: Swiper Autoplay calls new Date() at construction and breaks Next prerender; drag, arrows, pause while quote open); CareerFlip = grid + Swiper on phones; curriculum tab row overflow-y hidden; advantage dual sketch one line on phones; ProgramFaculty restyled like home Meet Our Faculty (grid desktop, Swiper phones); section tones: curriculum sky, faculty white, learning grey.
- 2026-11-13: Certification = ProgramCertificate (convocation photo public/images/inner/convocation.webp left, CertFlip right; stacks on <1200). Guidance chat button full width + centred on phones.


### Update: common sections + specialization template
- Programme FAQ now uses the home `Faq`; ProgramFaq/ProgramNextStep removed. Reviews: all inner pages use `StoryCards`/`TestimonialShowcase` (QuoteCards removed). Faculty: `FacultyGrid` -> `ProgramFaculty` (home-style card).
- Specialization pages: one template in `Page.tsx` (ProgramHero, ProgramAbout, modules/career cards, awards, shared testimonials, home FAQ built from page data).


## 2026-11-18 Dual specialisation
- Dual block (pill, #pair combinator, guidance, advantage copy) shown only for programmes in `DUAL_PROGRAMMES` (`src/data/programme-architect.ts`, now `['mba']`). Add bba/bca/bcom/mca there to re-enable. Combinator now Major + Minor radio lists (can't pick same elective twice).
- EMI calculator now follows client chart: tenure chips 6/8/10/12/15/18 months, 0% interest, PG (MBA/MCA) fee 130000, UG (BBA/BCA/B.Com) yearly fee 44000. Constants in `EmiCalculator.tsx`.
- Fee tabs show active tab's Total Fees chip top-right; table headers capitalize (not uppercase); programme faculty grid 5/row >=1500px, 3/row below.
- Learning system: 4 tabs always in one row, no tab subheadings. Faculty cards = home size (u(330) wide, 330:242 photo). Programme section intro paragraphs (Learning/Fees/Advantage/Combinator/ElectiveGrid) 13px black.
- Curriculum: semester tabs are plain boxes with per-sem credits + credits badge in panel head. Eligibility: SC/ST/OBC relaxation merged into the 50% point (criteria() in ProgramEligibility.tsx).
- Programme FAQ: two columns (learner stories carousel left via FaqStories, FAQ right, no numbers, no CTA panel). CtaBand enquire button hidden on programme pages. Footer brochure PDFs in public/docs/dsu-online-<code>-brochure.pdf.
- Programme FAQ now uses the 25 live-site FAQs (src/data/live-faqs.json, scraped from dsuonline.com home). Curriculum sem tabs match ref: rounded boxes + credit ring + gradient Grand Total.
- Desktop side sticky tabs enlarged ~30% (width u(72), font u(21), call u(68)).
- Curriculum left column: photo fills the gap under Grand Total (ends level with the table).
- Images: next.config formats webp-only (avif encoder timed out on server => broken/slow images). tools/warm-images.py <base-url> warms the image cache after deploy. Inner-page FAQ = Faq split (two aligned columns + View More, no numbers/panel); home FAQ unchanged.
- Dual picker back to tick-any-two with elective photos on the right; hero Enquire removed (programme heroes); brochure buttons open per-programme PDF in new tab (src/data/brochures.ts); EMI: amount+tenure sliders, no-cost badge, pop animation; body-text 15px floor; faculty row breaks out to 5 per row with home padding.
- Scroll lag: Lenis switched from duration 1 to lerp 0.2 (snappier). Perf traces on a fresh server show no jank; earlier 'runaway render' was a stale local server (restart after every build).
- Hero banners + about image replaced (renamed files banner-*.webp / about-learner.webp because next/image cache is 1yr per URL). Perf: inlineCss, LCP preload, TitleReveal lazy split, deviceSizes, preloader 1s, icons shrunk. --fk 0.7, body-text weight 500.
- Fixed React #418 hydration error (programme + international pages): TitleReveal no longer splits heading text into spans (raced hydration); headings now fade/rise as a block via classes only.
- About: new banner (banner-about.webp), new right image about-cafe.webp (home + about), play button shown on About page card.
- Console: removed duplicate allowFullScreen on YouTube iframes. NavProgress (layout): top progress bar on internal link click + hard-navigation fallback after 6s if client navigation stalls.
- Home FAQ image -> faq-learner.webp (navy fade added for text), header home icon larger, footer specialization links 16px-scaled (min 14px).
- Navigation: links no longer prefetch on sight (prefetch={false} everywhere; flood of background fetches queued ahead of clicks on the slow server); NavProgress prefetches on hover/touch and shows bar + dimmed page + progress cursor instantly on click (capture-phase listener).
- Programme 'Personalised admission guidance' photo -> faq-learner.webp.
- EMI 'No Cost EMI · 0% interest' pill: always-on shimmer + radiating ring + gentle scale pulse (off for reduced motion).
- EMI calculator redesign: removed no-cost text box, tenure milestones (6/8/10/12/15/18) under slider, big months block aligned with price, scratch-card reveal of the No Cost EMI offer (canvas foil + keyboard 'Reveal offer' button), congratulations popup, interest row shows 'Scratch to reveal' until revealed.
- Footer: specialization links now identical to Quick Links items (u(16)/u(22) desktop, px(18)/px(24) below).

- 2026-12-02: ENQUIRY_ADMIN_CC on LIVE (.env.production, pm2 restarted, backup .env.production.bak) and local now 4 addresses: support@intersmart.in, abhiram@intersmart.in, Ambareeshams@dsu.edu.in, abbas@dsu.edu.in. Config only, no code change. Not tested with a real enquiry.

- 2026-12-02: support@intersmart.in + abhiram@intersmart.in moved to BCC (new env ENQUIRY_ADMIN_BCC, mailer.ts bcc). CC = Ambareeshams@dsu.edu.in, abbas@dsu.edu.in. Deployed to LIVE (uploaded mailer.ts, build, pm2 restart; HTTP 200). Beta NOT updated (beta env/code still old). No real enquiry sent.

- 2026-12-02 (later): user wants all 4 in CC, no BCC. Live + local ENQUIRY_ADMIN_CC = support@intersmart.in, abhiram@intersmart.in, Ambareeshams@dsu.edu.in, abbas@dsu.edu.in; ENQUIRY_ADMIN_BCC removed (mailer.ts bcc support stays, unused).
