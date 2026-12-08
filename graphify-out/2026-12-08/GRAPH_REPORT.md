# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 142 files · ~114,433 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .scss 55, (none) 2, .ico 1)

## Summary
- 829 nodes · 2028 edges · 40 communities (35 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3c5e44f9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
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
- programs.ts
- app/page.tsx
- curriculumData.ts
- CareerFlip.tsx
- parse.ts
- AdmissionSteps.tsx
- ProgramAbout.tsx
- InnerPage.tsx
- ProgramLearning.tsx
- Footer.tsx
- mailer.ts
- EmiCalculator.tsx
- programme-faq.ts
- Header.tsx
- next
- layout.tsx
- ContentPage
- server.js
- ProgramAdvantage.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx
- InnerHero

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 83 edges
2. `react` - 60 edges
3. `next` - 53 edges
4. `ArrowLink()` - 44 edges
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
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Latest change` --references--> `ProgramHero()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/ProgramHero.tsx

## Import Cycles
- None detected.

## Communities (40 total, 5 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (43): react, ICON_BY_SLUG, ICONS, FaqList(), Faq, Arrow(), BlogSlider(), toIsoBlogDate() (+35 more)

### Community 1 - "Page.tsx"
Cohesion: 0.06
Nodes (27): CertFlip(), Pic, LeaderGrid(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS (+19 more)

### Community 2 - "CardSlider"
Cohesion: 0.11
Nodes (20): Latest change, swiper, body(), CareerShowcase(), Role, Card(), ElectiveGrid(), Item (+12 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ArrowLink"
Cohesion: 0.08
Nodes (47): ContactForm(), empty, Phase, Benefit(), Elective, ElectiveCombinator(), ICON, EnquireButton() (+39 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.09
Nodes (27): Tabs(), CardGrid(), Checklist(), ContactRow(), CtaLink(), DataTable(), DocList(), FacultyShowcase() (+19 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (38): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+30 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.15
Nodes (12): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+4 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.11
Nodes (31): Update 2026-10-27 (QA-issue round, new account), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams(), Params, resolve() (+23 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 16 - "programs.ts"
Cohesion: 0.24
Nodes (7): groups, metadata, SitemapPage(), Program, programs, Specialization, specializationHref()

### Community 18 - "app/page.tsx"
Cohesion: 0.05
Nodes (50): homeFaqs, HomePage(), ProgramHero(), ProgramHeroProps, StatNumber(), About(), aboutPhotos, Careers() (+42 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 21 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 22 - "parse.ts"
Cohesion: 0.26
Nodes (10): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+2 more)

### Community 23 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 25 - "InnerPage.tsx"
Cohesion: 0.15
Nodes (23): Accordion(), Flow(), isInternal(), Pic(), Qa(), Crumb, isFaq(), isStep() (+15 more)

### Community 26 - "ProgramLearning.tsx"
Cohesion: 0.31
Nodes (7): ICON, iconOf(), LearnItem, PHOTO, photoOf(), ProgramLearning(), TabFace()

### Community 27 - "Footer.tsx"
Cohesion: 0.30
Nodes (8): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), footerColumns

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "EmiCalculator.tsx"
Cohesion: 0.31
Nodes (7): EMI_TENURES, EmiCalculator(), inr(), PG, Plan, plansFor(), ScratchCard()

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 33 - "Header.tsx"
Cohesion: 0.17
Nodes (11): react-dom, FactsDrawer(), OPEN_FACTS, rows, Header(), Hit, CloseIcon(), MenuIcon() (+3 more)

### Community 35 - "next"
Cohesion: 0.16
Nodes (4): next, metadata, OG_IMAGE, SITE_URL

### Community 36 - "layout.tsx"
Cohesion: 0.15
Nodes (10): fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), Preloader(), SideTabs(), SmoothScroll() (+2 more)

### Community 38 - "ContentPage"
Cohesion: 0.20
Nodes (20): Architecture, CareerFlip(), ClassApart(), LogoWall(), Pic(), Split(), Body(), careers() (+12 more)

### Community 40 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "ProgramFaculty.tsx"
Cohesion: 0.21
Nodes (10): Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, FacultyGrid(), StoryCards(), Img, Card(), initials(), Item (+2 more)

### Community 52 - "InnerHero"
Cohesion: 0.29
Nodes (12): InnerRoute(), BlogIndex(), BlogPost(), slugify(), CtaBand(), InnerHero(), InnerPage(), Sec() (+4 more)

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 283 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `react`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `proxy.ts`, `programs.ts`, `app/page.tsx`, `curriculumData.ts`, `ProgramAbout.tsx`, `InnerPage.tsx`, `ProgramLearning.tsx`, `Footer.tsx`, `mailer.ts`, `Header.tsx`, `layout.tsx`, `server.js`, `ProgramAdvantage.tsx`, `ProgramFaculty.tsx`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.057511737089201875 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Page.tsx`, `Header.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `layout.tsx`, `international-learners/page.tsx`, `content.ts`, `FeeTabs.tsx`, `app/page.tsx`, `curriculumData.ts`, `CareerFlip.tsx`, `AdmissionSteps.tsx`, `InnerPage.tsx`, `ProgramLearning.tsx`, `Footer.tsx`, `EmiCalculator.tsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06025641025641026 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `react`, `Kit.tsx`, `ContentPage`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `content.ts`, `app/page.tsx`, `InnerHero`, `InnerPage.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._