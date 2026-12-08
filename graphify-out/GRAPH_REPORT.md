# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 140 files · ~112,154 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 56 file(s) not represented in the graph (top: .scss 53, (none) 2, .ico 1)

## Summary
- 811 nodes · 1966 edges · 37 communities (33 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06dc0712`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Testimonial.tsx
- Page.tsx
- CardSlider
- scrape.py
- ArrowLink
- package.json
- Kit.tsx
- compilerOptions
- react
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- content.ts
- DSU Online website (Next.js)
- AGENTS.md
- specViews
- CLAUDE.md
- Icon.tsx
- home.ts
- curriculumData.ts
- withEyebrow
- parse.ts
- Learning.tsx
- mailer.ts
- programme-faq.ts
- InnerPage.tsx
- site.ts
- FacultyArticles.tsx
- app/page.tsx
- next
- icons.tsx
- ProgramsBand.tsx
- ContentPage
- ProgramAdvantage.tsx
- FeeTabs.tsx
- faculty

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 81 edges
2. `react` - 58 edges
3. `next` - 52 edges
4. `ArrowLink()` - 38 edges
5. `CardSlider()` - 20 edges
6. `ChevronRight()` - 18 edges
7. `Flow()` - 16 edges
8. `compilerOptions` - 16 edges
9. `DSU Online — CHECKPOINT (read this first in any new session)` - 16 edges
10. `Icon()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Update 2026-10-26 (latest)` --references--> `flat()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Status` --references--> `faculty()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Update 2026-10-28` --references--> `ArrowLink()`  [INFERRED]
  CHECKPOINT.md → src/components/ui/ArrowLink.tsx
- `Latest change` --references--> `specEyebrow()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (37 total, 4 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.16
Nodes (14): Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter(), cx(), P (+6 more)

### Community 1 - "Page.tsx"
Cohesion: 0.08
Nodes (22): FaqList(), LeaderGrid(), Tabs(), DataTable(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial (+14 more)

### Community 2 - "CardSlider"
Cohesion: 0.05
Nodes (37): Latest change, AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap() (+29 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ArrowLink"
Cohesion: 0.11
Nodes (34): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+26 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (37): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+29 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.11
Nodes (22): CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), FacultyShowcase(), highlight(), HIGHLIGHTS (+14 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "react"
Cohesion: 0.08
Nodes (41): gsap, react, feeRows, heroUsps, img(), InternationalLearners(), metadata, money() (+33 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.14
Nodes (13): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+5 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.09
Nodes (42): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+34 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "specViews"
Cohesion: 0.24
Nodes (12): CareerFlip(), Head(), LearningCards(), lsIcon(), careers(), isP(), learningCards(), specEyebrow() (+4 more)

### Community 16 - "Icon.tsx"
Cohesion: 0.33
Nodes (3): certifications, whyItems, iconSize

### Community 18 - "home.ts"
Cohesion: 0.10
Nodes (19): aboutPhotos, first, slidePos, slideSize, aboutCopy, aboutFeatures, aboutStats, articles (+11 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "withEyebrow"
Cohesion: 0.40
Nodes (4): withEyebrow(), headFor(), SectionHead, sectionHeads

### Community 22 - "parse.ts"
Cohesion: 0.17
Nodes (13): cleanBlocks(), isNote(), isQuote(), asImg(), Faq, Img, parseFaq(), parseFaqByQuestionMarks() (+5 more)

### Community 27 - "Learning.tsx"
Cohesion: 0.53
Nodes (3): VideoTile(), PlayIcon(), bentoTiles

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.10
Nodes (29): Accordion(), Flow(), isInternal(), Pic(), Qa(), InnerPage(), isFaq(), isStep() (+21 more)

### Community 32 - "site.ts"
Cohesion: 0.20
Nodes (8): tickerItems, announcements, NavLink, showAnnouncement, showFacultyInsights, showHomeBlogs, showHomeCareers, homeTestimonials

### Community 33 - "FacultyArticles.tsx"
Cohesion: 0.18
Nodes (14): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), CardCarousel(), Props (+6 more)

### Community 34 - "app/page.tsx"
Cohesion: 0.21
Nodes (16): Architecture, Update 2026-10-27 (QA-issue round, new account), homeFaqs, HomePage(), Reveal(), About(), AboutBand(), Careers() (+8 more)

### Community 35 - "next"
Cohesion: 0.07
Nodes (14): next, app, { createServer }, handle, next, metadata, Pic, halves() (+6 more)

### Community 36 - "icons.tsx"
Cohesion: 0.06
Nodes (38): lenis, fontMain, metadata, RootLayout(), EnquireButton(), BROCHURE, BrochureForm(), EnquiryContext (+30 more)

### Community 37 - "ProgramsBand.tsx"
Cohesion: 0.25
Nodes (5): order, photos, Rect, Props, Rect

### Community 38 - "ContentPage"
Cohesion: 0.14
Nodes (25): CertFlip(), slugify(), ClassApart(), LogoWall(), Pic(), Sec(), Split(), NpfWidget() (+17 more)

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (10): Card(), Ico(), P, advantageBanner, AdvantageCard, advantageCards, advantageLead, advantageTitle (+2 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "faculty"
Cohesion: 0.40
Nodes (5): Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), TestimonialGrid()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 273 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `react`, `content.ts`, `Icon.tsx`, `home.ts`, `curriculumData.ts`, `mailer.ts`, `InnerPage.tsx`, `site.ts`, `FacultyArticles.tsx`, `app/page.tsx`, `icons.tsx`, `ProgramsBand.tsx`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08199643493761141 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `content.ts`, `home.ts`, `curriculumData.ts`, `parse.ts`, `Learning.tsx`, `InnerPage.tsx`, `FacultyArticles.tsx`, `app/page.tsx`, `next`, `icons.tsx`, `ProgramsBand.tsx`, `ContentPage`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `CardSlider` be split into smaller, more focused modules?**
  _Cohesion score 0.05202661826981246 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `app/page.tsx`, `icons.tsx`, `ProgramsBand.tsx`, `Kit.tsx`, `react`, `DSU Online — CHECKPOINT (read this first in any new session)`, `content.ts`, `home.ts`, `InnerPage.tsx`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._