# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 145 files · ~116,613 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 821 nodes · 1975 edges · 37 communities (32 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `257f07f2`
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
- react
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- content.ts
- DSU Online website (Next.js)
- AGENTS.md
- programs.ts
- CLAUDE.md
- site.ts
- app/page.tsx
- curriculumData.ts
- src_components_inner_kit_module
- parse.ts
- faculty
- proxy.ts
- icons.tsx
- EnquiryProvider.tsx
- mailer.ts
- programme-faq.ts
- InnerPage.tsx
- FactsDrawer.tsx
- next
- layout.tsx
- ContentPage
- ProgramAdvantage.tsx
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
- `Update 2026-10-28` --references--> `ArrowLink()`  [INFERRED]
  CHECKPOINT.md → src/components/ui/ArrowLink.tsx
- `Status` --references--> `faculty()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ContentPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (37 total, 5 thin omitted)

### Community 0 - "FacultyArticles.tsx"
Cohesion: 0.06
Nodes (42): FacultyShowcase(), Img, Card(), initials(), Item, ProgramFaculty(), avatar(), FacultyArticles() (+34 more)

### Community 1 - "Page.tsx"
Cohesion: 0.08
Nodes (16): CertFlip(), Pic, ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, P (+8 more)

### Community 2 - "CardSlider"
Cohesion: 0.05
Nodes (43): Latest change, swiper, AdmissionSteps(), heading(), ic, icons, Step, StepCard() (+35 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ContactForm.tsx"
Cohesion: 0.16
Nodes (20): ContactForm(), empty, Phase, CallbackForm(), Phase, programmes, formCountries, CountryPicker() (+12 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.10
Nodes (24): Tabs(), CardGrid(), Checklist(), ContactRow(), CtaLink(), DataTable(), DocList(), highlight() (+16 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "react"
Cohesion: 0.08
Nodes (40): gsap, react, feeRows, heroUsps, img(), InternationalLearners(), metadata, money() (+32 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.14
Nodes (13): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Update 2026-10-26 (latest) (+5 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.09
Nodes (36): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+28 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "programs.ts"
Cohesion: 0.25
Nodes (9): BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), Program, programs (+1 more)

### Community 16 - "site.ts"
Cohesion: 0.17
Nodes (12): Header(), Hit, MenuIcon(), UserIcon(), announcements, footerColumns, mainNav, moreNav (+4 more)

### Community 18 - "app/page.tsx"
Cohesion: 0.06
Nodes (48): Architecture, homeFaqs, HomePage(), StatNumber(), About(), AboutBand(), aboutPhotos, Careers() (+40 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 21 - "src_components_inner_kit_module"
Cohesion: 0.25
Nodes (5): icons, PayOptions(), stroke, WhyItem, WhyTabs()

### Community 22 - "parse.ts"
Cohesion: 0.17
Nodes (12): cleanBlocks(), isNote(), isQuote(), FaqList(), asImg(), Faq, parseFaq(), parseFaqByQuestionMarks() (+4 more)

### Community 23 - "faculty"
Cohesion: 0.29
Nodes (7): Status, Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), TestimonialGrid()

### Community 25 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 26 - "icons.tsx"
Cohesion: 0.23
Nodes (5): SideTabs(), base, P, PhoneIcon(), WhatsAppIcon()

### Community 27 - "EnquiryProvider.tsx"
Cohesion: 0.29
Nodes (4): NpfWidget(), EnquiryModal(), EnquiryContext, brochureWidget

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.08
Nodes (45): InnerRoute(), Accordion(), BlogIndex(), BlogPost(), Chunk, EnquireButton(), Flow(), isInternal() (+37 more)

### Community 34 - "FactsDrawer.tsx"
Cohesion: 0.40
Nodes (4): FactsDrawer(), OPEN_FACTS, rows, CloseIcon()

### Community 35 - "next"
Cohesion: 0.15
Nodes (8): next, app, { createServer }, handle, next, metadata, OG_IMAGE, SITE_URL

### Community 36 - "layout.tsx"
Cohesion: 0.15
Nodes (11): lenis, fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), mark(), NewTabLinks() (+3 more)

### Community 38 - "ContentPage"
Cohesion: 0.12
Nodes (28): slugify(), LeaderGrid(), ClassApart(), LearningCards(), LogoWall(), lsIcon(), Pic(), Sec() (+20 more)

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 273 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `FacultyArticles.tsx`, `Page.tsx`, `CardSlider`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `react`, `content.ts`, `programs.ts`, `site.ts`, `app/page.tsx`, `curriculumData.ts`, `src_components_inner_kit_module`, `proxy.ts`, `icons.tsx`, `mailer.ts`, `InnerPage.tsx`, `layout.tsx`, `not-found.tsx`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `FacultyArticles.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.061057692307692306 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `FacultyArticles.tsx`, `Page.tsx`, `CardSlider`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `content.ts`, `programs.ts`, `site.ts`, `app/page.tsx`, `curriculumData.ts`, `src_components_inner_kit_module`, `parse.ts`, `icons.tsx`, `EnquiryProvider.tsx`, `InnerPage.tsx`, `FactsDrawer.tsx`, `layout.tsx`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08374384236453201 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `InnerPage.tsx` to `FacultyArticles.tsx`, `ContactForm.tsx`, `Kit.tsx`, `react`, `DSU Online — CHECKPOINT (read this first in any new session)`, `content.ts`, `app/page.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._