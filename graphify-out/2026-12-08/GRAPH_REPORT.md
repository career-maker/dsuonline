# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 141 files · ~112,391 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 56 file(s) not represented in the graph (top: .scss 53, (none) 2, .ico 1)

## Summary
- 814 nodes · 1973 edges · 40 communities (34 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `391014d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- icons.tsx
- Page.tsx
- CardSlider
- scrape.py
- EnquiryModal.tsx
- package.json
- Kit.tsx
- compilerOptions
- react
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- content.ts
- DSU Online website (Next.js)
- AGENTS.md
- About.tsx
- CLAUDE.md
- Icon
- home.ts
- curriculumData.ts
- slugify
- parse.ts
- CareerFlip.tsx
- AdmissionSteps.tsx
- proxy.ts
- ProgramAbout.tsx
- FramedImage
- mailer.ts
- Careers.tsx
- programme-faq.ts
- InnerPage.tsx
- Blogs.tsx
- app/page.tsx
- next
- layout.tsx
- ContentPage
- ProgramAdvantage.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 81 edges
2. `react` - 59 edges
3. `next` - 52 edges
4. `ArrowLink()` - 38 edges
5. `CardSlider()` - 20 edges
6. `ChevronRight()` - 18 edges
7. `Flow()` - 16 edges
8. `compilerOptions` - 16 edges
9. `DSU Online — CHECKPOINT (read this first in any new session)` - 16 edges
10. `Icon()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Update 2026-10-28` --references--> `ArrowLink()`  [INFERRED]
  CHECKPOINT.md → src/components/ui/ArrowLink.tsx
- `Update 2026-10-26 (latest)` --references--> `flat()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Latest change` --references--> `specEyebrow()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Status` --references--> `faculty()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (40 total, 6 thin omitted)

### Community 0 - "icons.tsx"
Cohesion: 0.07
Nodes (32): FacultyShowcase(), Faq, avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate() (+24 more)

### Community 1 - "Page.tsx"
Cohesion: 0.07
Nodes (26): CertFlip(), Pic, FaqList(), LeaderGrid(), Tabs(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE (+18 more)

### Community 2 - "CardSlider"
Cohesion: 0.09
Nodes (22): Latest change, swiper, body(), CareerShowcase(), Role, Card(), ElectiveGrid(), Item (+14 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "EnquiryModal.tsx"
Cohesion: 0.08
Nodes (42): ContactForm(), empty, Phase, FIELDS, Phase, ProgramGuidance(), QueryForm(), CallbackForm() (+34 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (35): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+27 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.12
Nodes (21): CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), highlight(), HIGHLIGHTS, LearningCards() (+13 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "react"
Cohesion: 0.07
Nodes (44): gsap, react, feeRows, heroUsps, img(), InternationalLearners(), metadata, money() (+36 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.15
Nodes (12): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Update 2026-10-27 (QA-issue round, new account) (+4 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.09
Nodes (32): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+24 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "About.tsx"
Cohesion: 0.25
Nodes (7): Architecture, StatNumber(), AboutBand(), Counter(), aboutCopy, aboutFeatures, aboutStats

### Community 16 - "Icon"
Cohesion: 0.36
Nodes (4): Testimonials(), Icon(), tickerItems, iconSize

### Community 18 - "home.ts"
Cohesion: 0.14
Nodes (12): articles, awards, BentoTile, bentoTiles, blogs, certifications, faculty, faqs (+4 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 21 - "slugify"
Cohesion: 0.29
Nodes (6): slugify(), Sec(), withEyebrow(), headFor(), SectionHead, sectionHeads

### Community 22 - "parse.ts"
Cohesion: 0.27
Nodes (9): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+1 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 24 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 25 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 27 - "FramedImage"
Cohesion: 0.33
Nodes (6): Learning(), VideoTile(), FramedImage(), Props, Rect, PlayIcon()

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.07
Nodes (52): InnerRoute(), Accordion(), BlogIndex(), BlogPost(), Chunk, EnquireButton(), Flow(), isInternal() (+44 more)

### Community 33 - "Blogs.tsx"
Cohesion: 0.24
Nodes (10): Blogs(), MONTHS, ord(), toSlide(), Arrow(), BlogSlider(), Slide, toIsoBlogDate() (+2 more)

### Community 34 - "app/page.tsx"
Cohesion: 0.22
Nodes (11): homeFaqs, HomePage(), About(), Careers(), Faq(), first, Hero(), slidePos (+3 more)

### Community 35 - "next"
Cohesion: 0.17
Nodes (5): next, app, { createServer }, handle, next

### Community 36 - "layout.tsx"
Cohesion: 0.08
Nodes (25): lenis, react-dom, fontMain, metadata, RootLayout(), EnquiryProvider(), FactsDrawer(), OPEN_FACTS (+17 more)

### Community 38 - "ContentPage"
Cohesion: 0.16
Nodes (27): Status, Update 2026-10-26 (latest), CareerFlip(), ClassApart(), DataTable(), Head(), LogoWall(), Pic() (+19 more)

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "ProgramFaculty.tsx"
Cohesion: 0.21
Nodes (10): Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, FacultyGrid(), StoryCards(), Img, Card(), initials(), Item (+2 more)

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 273 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `icons.tsx`, `Page.tsx`, `CardSlider`, `EnquiryModal.tsx`, `package.json`, `Kit.tsx`, `react`, `content.ts`, `Icon`, `home.ts`, `curriculumData.ts`, `proxy.ts`, `ProgramAbout.tsx`, `FramedImage`, `mailer.ts`, `Careers.tsx`, `InnerPage.tsx`, `Blogs.tsx`, `app/page.tsx`, `layout.tsx`, `ProgramAdvantage.tsx`, `ProgramFaculty.tsx`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `icons.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07058001397624039 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `icons.tsx`, `Page.tsx`, `CardSlider`, `Blogs.tsx`, `EnquiryModal.tsx`, `package.json`, `Kit.tsx`, `layout.tsx`, `app/page.tsx`, `FeeTabs.tsx`, `About.tsx`, `home.ts`, `curriculumData.ts`, `CareerFlip.tsx`, `AdmissionSteps.tsx`, `FramedImage`, `Careers.tsx`, `InnerPage.tsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `InnerPage.tsx` to `icons.tsx`, `Blogs.tsx`, `app/page.tsx`, `EnquiryModal.tsx`, `Kit.tsx`, `react`, `DSU Online — CHECKPOINT (read this first in any new session)`, `About.tsx`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._