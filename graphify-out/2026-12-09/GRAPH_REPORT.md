# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 145 files · ~117,008 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 822 nodes · 1976 edges · 45 communities (37 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b20a2d5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- FacultyArticles.tsx
- Page.tsx
- CardSlider
- scrape.py
- ContactForm.tsx
- package.json
- Kit.tsx
- compilerOptions
- international-learners/page.tsx
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- content.ts
- DSU Online website (Next.js)
- AGENTS.md
- Footer.tsx
- CLAUDE.md
- Header.tsx
- home.ts
- curriculumData.ts
- ArrowLink
- parse.ts
- app/page.tsx
- site.ts
- proxy.ts
- icons.tsx
- react
- mailer.ts
- About.tsx
- programme-faq.ts
- InnerPage.tsx
- specViews
- Learning.tsx
- Hero.tsx
- next
- layout.tsx
- ContentPage
- ProgramEligibility.tsx
- ProgramAbout.tsx
- electiveIcons.tsx
- ProgramAdvantage.tsx
- section-heads.ts
- FeeTabs.tsx

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 80 edges
2. `react` - 60 edges
3. `next` - 52 edges
4. `ArrowLink()` - 36 edges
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

## Communities (45 total, 8 thin omitted)

### Community 0 - "FacultyArticles.tsx"
Cohesion: 0.07
Nodes (37): Card(), initials(), Item, avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip() (+29 more)

### Community 1 - "Page.tsx"
Cohesion: 0.09
Nodes (23): FaqList(), LeaderGrid(), Tabs(), DataTable(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial (+15 more)

### Community 2 - "CardSlider"
Cohesion: 0.06
Nodes (34): Latest change, swiper, AdmissionSteps(), heading(), ic, icons, Step, StepCard() (+26 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ContactForm.tsx"
Cohesion: 0.17
Nodes (20): ContactForm(), empty, Phase, CallbackForm(), Phase, programmes, CountryPicker(), Flag() (+12 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (37): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+29 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.09
Nodes (27): Update: common sections + specialization template, CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), FacultyGrid(), FacultyShowcase() (+19 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.09
Nodes (37): feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE, tints (+29 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.12
Nodes (15): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+7 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.06
Nodes (51): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), BLURB_OVERRIDES, generateMetadata() (+43 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "Footer.tsx"
Cohesion: 0.35
Nodes (7): BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), footerColumns

### Community 16 - "Header.tsx"
Cohesion: 0.28
Nodes (7): react-dom, Header(), Hit, MenuIcon(), UserIcon(), mainNav, moreNav

### Community 18 - "home.ts"
Cohesion: 0.14
Nodes (13): articles, awards, BentoTile, blogs, careerTabs, certifications, faculty, faqs (+5 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "ArrowLink"
Cohesion: 0.19
Nodes (12): EnquireButton(), ProgramHero(), ProgramHeroProps, useEnquiry(), order, photos, Rect, ArrowLink() (+4 more)

### Community 22 - "parse.ts"
Cohesion: 0.18
Nodes (12): cleanBlocks(), isNote(), isQuote(), asImg(), Faq, Img, parseFaq(), parseFaqByQuestionMarks() (+4 more)

### Community 23 - "app/page.tsx"
Cohesion: 0.27
Nodes (13): homeFaqs, HomePage(), About(), Careers(), Faq(), Hero(), Learning(), ProgramsBand() (+5 more)

### Community 24 - "site.ts"
Cohesion: 0.18
Nodes (8): tickerItems, iconSize, announcements, NavLink, showAnnouncement, showFacultyInsights, showHomeBlogs, showHomeCareers

### Community 25 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 26 - "icons.tsx"
Cohesion: 0.23
Nodes (5): SideTabs(), base, P, PhoneIcon(), WhatsAppIcon()

### Community 27 - "react"
Cohesion: 0.18
Nodes (9): react, NpfWidget(), EnquiryModal(), EnquiryContext, EnquiryProvider(), OPEN_FACTS, rows, CloseIcon() (+1 more)

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "About.tsx"
Cohesion: 0.23
Nodes (8): Architecture, StatNumber(), AboutBand(), aboutPhotos, Counter(), aboutCopy, aboutFeatures, aboutStats

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.15
Nodes (24): Accordion(), Flow(), isInternal(), Pic(), Qa(), InnerPage(), isFaq(), isStep() (+16 more)

### Community 32 - "specViews"
Cohesion: 0.24
Nodes (12): CareerFlip(), Head(), LearningCards(), lsIcon(), careers(), isP(), learningCards(), specEyebrow() (+4 more)

### Community 33 - "Learning.tsx"
Cohesion: 0.31
Nodes (5): VideoTile(), Props, Rect, PlayIcon(), bentoTiles

### Community 34 - "Hero.tsx"
Cohesion: 0.33
Nodes (4): first, slidePos, slideSize, heroSlides

### Community 35 - "next"
Cohesion: 0.17
Nodes (6): next, app, { createServer }, handle, next, Pic

### Community 36 - "layout.tsx"
Cohesion: 0.16
Nodes (10): fontMain, metadata, RootLayout(), FactsDrawer(), NavProgress(), mark(), NewTabLinks(), Preloader() (+2 more)

### Community 38 - "ContentPage"
Cohesion: 0.14
Nodes (26): CertFlip(), slugify(), ClassApart(), LogoWall(), Pic(), Sec(), Split(), Body() (+18 more)

### Community 39 - "ProgramEligibility.tsx"
Cohesion: 0.60
Nodes (3): criteria(), iconOf(), ProgramEligibility()

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (10): Card(), Ico(), P, advantageBanner, AdvantageCard, advantageCards, advantageLead, advantageTitle (+2 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 274 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `FacultyArticles.tsx`, `Page.tsx`, `CardSlider`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `Footer.tsx`, `Header.tsx`, `home.ts`, `curriculumData.ts`, `ArrowLink`, `app/page.tsx`, `site.ts`, `proxy.ts`, `icons.tsx`, `mailer.ts`, `InnerPage.tsx`, `Learning.tsx`, `Hero.tsx`, `layout.tsx`, `not-found.tsx`, `ProgramAbout.tsx`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `FacultyArticles.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `FacultyArticles.tsx`, `Page.tsx`, `CardSlider`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `Footer.tsx`, `Header.tsx`, `home.ts`, `curriculumData.ts`, `ArrowLink`, `parse.ts`, `app/page.tsx`, `icons.tsx`, `About.tsx`, `InnerPage.tsx`, `Learning.tsx`, `Hero.tsx`, `next`, `layout.tsx`, `electiveIcons.tsx`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0855614973262032 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `Hero.tsx`, `ContactForm.tsx`, `Kit.tsx`, `ProgramEligibility.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `content.ts`, `app/page.tsx`, `About.tsx`, `InnerPage.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._