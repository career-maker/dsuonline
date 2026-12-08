# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 141 files · ~112,921 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 818 nodes · 1993 edges · 48 communities (42 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `72f9cb6b`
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
- InnerPage.tsx
- DSU Online website (Next.js)
- AGENTS.md
- proxy.ts
- CLAUDE.md
- Header.tsx
- home.ts
- curriculumData.ts
- CareerFlip.tsx
- parse.ts
- AdmissionSteps.tsx
- ProgramAbout.tsx
- About.tsx
- programs.ts
- Learning.tsx
- mailer.ts
- SpecCore.tsx
- programme-faq.ts
- ProgramHero.tsx
- app/page.tsx
- react
- Icon
- next
- layout.tsx
- ProgramsBand.tsx
- ContentPage
- ElectiveCombinator.tsx
- server.js
- ProgramAdvantage.tsx
- EnquiryProvider.tsx
- Hero.tsx
- FactsDrawer.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 82 edges
2. `react` - 59 edges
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
- `Update: common sections + specialization template` --references--> `StoryCards()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Kit.tsx
- `Latest change` --references--> `ProgramHero()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/ProgramHero.tsx

## Import Cycles
- None detected.

## Communities (48 total, 6 thin omitted)

### Community 0 - "icons.tsx"
Cohesion: 0.07
Nodes (33): Faq, avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), Faq() (+25 more)

### Community 1 - "Page.tsx"
Cohesion: 0.09
Nodes (22): FaqList(), LeaderGrid(), Tabs(), DataTable(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial (+14 more)

### Community 2 - "CardSlider"
Cohesion: 0.12
Nodes (21): Latest change, swiper, CareerFlip(), body(), CareerShowcase(), Role, Card(), ElectiveGrid() (+13 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ArrowLink"
Cohesion: 0.10
Nodes (36): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+28 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (34): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+26 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.10
Nodes (24): CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), FacultyShowcase(), highlight(), HIGHLIGHTS (+16 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (38): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+30 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.14
Nodes (13): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+5 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "InnerPage.tsx"
Cohesion: 0.07
Nodes (60): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+52 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 16 - "Header.tsx"
Cohesion: 0.28
Nodes (7): react-dom, Header(), Hit, MenuIcon(), UserIcon(), mainNav, moreNav

### Community 18 - "home.ts"
Cohesion: 0.15
Nodes (12): articles, BentoTile, blogs, careerTabs, certifications, faculty, faqs, homePrograms (+4 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 22 - "parse.ts"
Cohesion: 0.27
Nodes (9): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+1 more)

### Community 23 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 25 - "About.tsx"
Cohesion: 0.22
Nodes (6): aboutPhotos, Props, Rect, aboutCopy, aboutFeatures, aboutStats

### Community 26 - "programs.ts"
Cohesion: 0.21
Nodes (10): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), Program (+2 more)

### Community 27 - "Learning.tsx"
Cohesion: 0.53
Nodes (3): VideoTile(), PlayIcon(), bentoTiles

### Community 28 - "mailer.ts"
Cohesion: 0.19
Nodes (17): nextConfig, nodemailer, clean(), hits, limited(), POST(), adminMail(), Enquiry (+9 more)

### Community 29 - "SpecCore.tsx"
Cohesion: 0.40
Nodes (3): SpecCore(), SPEC_EXTRAS, SpecExtra

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "ProgramHero.tsx"
Cohesion: 0.36
Nodes (4): ProgramHeroProps, StatNumber(), Counter(), heroSlides

### Community 32 - "app/page.tsx"
Cohesion: 0.18
Nodes (9): homeFaqs, Recognitions(), awards, tickerItems, announcements, NavLink, showAnnouncement, showHomeBlogs (+1 more)

### Community 33 - "react"
Cohesion: 0.09
Nodes (23): react, Pic, ICON_BY_SLUG, ICONS, ICON, iconOf(), LearnItem, PHOTO (+15 more)

### Community 34 - "Icon"
Cohesion: 0.31
Nodes (11): Update 2026-10-27 (QA-issue round, new account), HomePage(), Reveal(), About(), AboutBand(), Careers(), Learning(), ProgramsBand() (+3 more)

### Community 35 - "next"
Cohesion: 0.27
Nodes (4): next, metadata, OG_IMAGE, SITE_URL

### Community 36 - "layout.tsx"
Cohesion: 0.17
Nodes (9): lenis, fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), Preloader(), SmoothScroll() (+1 more)

### Community 37 - "ProgramsBand.tsx"
Cohesion: 0.29
Nodes (4): order, photos, Rect, iconSize

### Community 38 - "ContentPage"
Cohesion: 0.11
Nodes (29): Architecture, CertFlip(), slugify(), ClassApart(), LogoWall(), Pic(), Sec(), Split() (+21 more)

### Community 39 - "ElectiveCombinator.tsx"
Cohesion: 0.31
Nodes (6): Benefit(), Elective, ElectiveCombinator(), ICON, architectCopy, DUAL_PROGRAMMES

### Community 40 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 43 - "EnquiryProvider.tsx"
Cohesion: 0.33
Nodes (6): EnquireButton(), EnquiryContext, useEnquiry(), SideTabs(), PhoneIcon(), WhatsAppIcon()

### Community 44 - "Hero.tsx"
Cohesion: 0.33
Nodes (4): first, Hero(), slidePos, slideSize

### Community 45 - "FactsDrawer.tsx"
Cohesion: 0.40
Nodes (3): FactsDrawer(), OPEN_FACTS, rows

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "ProgramFaculty.tsx"
Cohesion: 0.27
Nodes (8): Update: common sections + specialization template, FacultyGrid(), faculty(), Img, Card(), initials(), Item, ProgramFaculty()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 276 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `icons.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `InnerPage.tsx`, `proxy.ts`, `Header.tsx`, `home.ts`, `curriculumData.ts`, `ProgramAbout.tsx`, `About.tsx`, `programs.ts`, `mailer.ts`, `ProgramHero.tsx`, `app/page.tsx`, `react`, `layout.tsx`, `ProgramsBand.tsx`, `ElectiveCombinator.tsx`, `server.js`, `not-found.tsx`, `ProgramAdvantage.tsx`, `EnquiryProvider.tsx`, `Hero.tsx`, `ProgramFaculty.tsx`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `icons.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06936026936026936 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `icons.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `InnerPage.tsx`, `Header.tsx`, `home.ts`, `curriculumData.ts`, `CareerFlip.tsx`, `AdmissionSteps.tsx`, `About.tsx`, `programs.ts`, `Learning.tsx`, `ProgramHero.tsx`, `app/page.tsx`, `layout.tsx`, `ProgramsBand.tsx`, `ContentPage`, `ElectiveCombinator.tsx`, `EnquiryProvider.tsx`, `Hero.tsx`, `FactsDrawer.tsx`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08901515151515152 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `icons.tsx`, `react`, `Icon`, `ProgramsBand.tsx`, `Kit.tsx`, `ElectiveCombinator.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `InnerPage.tsx`, `EnquiryProvider.tsx`, `ContentPage`, `Hero.tsx`, `About.tsx`, `ProgramHero.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._