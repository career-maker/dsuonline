# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 142 files · ~114,097 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .scss 55, (none) 2, .ico 1)

## Summary
- 827 nodes · 2008 edges · 47 communities (41 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0440b64e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- icons.tsx
- Page.tsx
- CardSlider
- scrape.py
- ArrowLink
- package.json
- Kit.tsx
- compilerOptions
- international-learners/page.tsx
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- content.ts
- DSU Online website (Next.js)
- AGENTS.md
- proxy.ts
- CLAUDE.md
- Header.tsx
- home.ts
- curriculumData.ts
- InnerHero
- parse.ts
- specViews
- ProgramAbout.tsx
- InnerPage.tsx
- Footer.tsx
- Icon
- mailer.ts
- EmiCalculator.tsx
- programme-faq.ts
- ProgramHero.tsx
- app/page.tsx
- react
- FramedImage
- next
- layout.tsx
- ProgramsBand.tsx
- ContentPage
- ElectiveCombinator.tsx
- server.js
- ProgramAdvantage.tsx
- SideTabs.tsx
- Hero.tsx
- FeeTabs.tsx
- faculty

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 83 edges
2. `react` - 60 edges
3. `next` - 53 edges
4. `ArrowLink()` - 42 edges
5. `CardSlider()` - 22 edges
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

## Communities (47 total, 6 thin omitted)

### Community 0 - "icons.tsx"
Cohesion: 0.08
Nodes (30): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), Avatar(), AvatarFallback() (+22 more)

### Community 1 - "Page.tsx"
Cohesion: 0.09
Nodes (18): ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, P, Props, Seg (+10 more)

### Community 2 - "CardSlider"
Cohesion: 0.05
Nodes (38): Latest change, swiper, AdmissionSteps(), heading(), ic, icons, Step, StepCard() (+30 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ArrowLink"
Cohesion: 0.10
Nodes (36): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+28 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.10
Nodes (25): Tabs(), CardGrid(), Checklist(), ContactRow(), CtaLink(), DataTable(), DocList(), FacultyShowcase() (+17 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (38): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+30 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.12
Nodes (15): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+7 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.07
Nodes (40): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+32 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 16 - "Header.tsx"
Cohesion: 0.21
Nodes (10): react-dom, EnquireButton(), EnquiryContext, useEnquiry(), Header(), Hit, MenuIcon(), UserIcon() (+2 more)

### Community 18 - "home.ts"
Cohesion: 0.13
Nodes (14): aboutPhotos, aboutCopy, aboutFeatures, aboutStats, articles, BentoTile, blogs, certifications (+6 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "InnerHero"
Cohesion: 0.26
Nodes (11): InnerRoute(), BlogIndex(), BlogPost(), slugify(), CtaBand(), InnerHero(), Sec(), NpfWidget() (+3 more)

### Community 22 - "parse.ts"
Cohesion: 0.18
Nodes (13): cleanBlocks(), isNote(), isQuote(), FaqList(), asImg(), Faq, Img, parseFaq() (+5 more)

### Community 23 - "specViews"
Cohesion: 0.24
Nodes (12): CareerFlip(), Head(), LearningCards(), lsIcon(), careers(), isP(), learningCards(), specEyebrow() (+4 more)

### Community 25 - "InnerPage.tsx"
Cohesion: 0.15
Nodes (24): Accordion(), Flow(), isInternal(), Pic(), Qa(), InnerPage(), isFaq(), isStep() (+16 more)

### Community 26 - "Footer.tsx"
Cohesion: 0.30
Nodes (8): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), footerColumns

### Community 27 - "Icon"
Cohesion: 0.31
Nodes (8): Architecture, AboutBand(), Learning(), VideoTile(), WhyChoose(), Icon(), PlayIcon(), bentoTiles

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "EmiCalculator.tsx"
Cohesion: 0.31
Nodes (7): EMI_TENURES, EmiCalculator(), inr(), PG, Plan, plansFor(), ScratchCard()

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "ProgramHero.tsx"
Cohesion: 0.33
Nodes (5): ProgramHero(), ProgramHeroProps, StatNumber(), Counter(), brochureHref()

### Community 32 - "app/page.tsx"
Cohesion: 0.14
Nodes (14): homeFaqs, HomePage(), Blogs(), Faq(), ProgramsBand(), Recognitions(), Testimonials(), awards (+6 more)

### Community 33 - "react"
Cohesion: 0.15
Nodes (6): react, Pic, ICON_BY_SLUG, ICONS, OPEN_FACTS, rows

### Community 34 - "FramedImage"
Cohesion: 0.24
Nodes (7): About(), Careers(), FramedImage(), Props, Rect, careerTabs, recruiters

### Community 35 - "next"
Cohesion: 0.27
Nodes (4): next, metadata, OG_IMAGE, SITE_URL

### Community 36 - "layout.tsx"
Cohesion: 0.18
Nodes (9): fontMain, metadata, RootLayout(), EnquiryProvider(), FactsDrawer(), NavProgress(), Preloader(), SmoothScroll() (+1 more)

### Community 37 - "ProgramsBand.tsx"
Cohesion: 0.29
Nodes (4): order, photos, Rect, iconSize

### Community 38 - "ContentPage"
Cohesion: 0.15
Nodes (21): CertFlip(), LeaderGrid(), ClassApart(), LogoWall(), Pic(), Split(), Body(), certificates() (+13 more)

### Community 39 - "ElectiveCombinator.tsx"
Cohesion: 0.31
Nodes (6): Benefit(), Elective, ElectiveCombinator(), ICON, architectCopy, DUAL_PROGRAMMES

### Community 40 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 43 - "SideTabs.tsx"
Cohesion: 0.60
Nodes (3): SideTabs(), PhoneIcon(), WhatsAppIcon()

### Community 44 - "Hero.tsx"
Cohesion: 0.29
Nodes (5): first, Hero(), slidePos, slideSize, heroSlides

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "faculty"
Cohesion: 0.40
Nodes (5): Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), TestimonialGrid()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 280 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `icons.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `proxy.ts`, `Header.tsx`, `home.ts`, `curriculumData.ts`, `ProgramAbout.tsx`, `InnerPage.tsx`, `Footer.tsx`, `mailer.ts`, `ProgramHero.tsx`, `app/page.tsx`, `react`, `FramedImage`, `layout.tsx`, `ProgramsBand.tsx`, `ElectiveCombinator.tsx`, `server.js`, `not-found.tsx`, `ProgramAdvantage.tsx`, `SideTabs.tsx`, `Hero.tsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `icons.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07673469387755102 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `icons.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `Header.tsx`, `home.ts`, `curriculumData.ts`, `InnerHero`, `parse.ts`, `InnerPage.tsx`, `Footer.tsx`, `Icon`, `EmiCalculator.tsx`, `ProgramHero.tsx`, `app/page.tsx`, `FramedImage`, `layout.tsx`, `ProgramsBand.tsx`, `ElectiveCombinator.tsx`, `Hero.tsx`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09401709401709402 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `icons.tsx`, `app/page.tsx`, `ProgramsBand.tsx`, `Kit.tsx`, `ElectiveCombinator.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `content.ts`, `Hero.tsx`, `Header.tsx`, `home.ts`, `InnerHero`, `InnerPage.tsx`, `Icon`, `ProgramHero.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._