# Graph Report - dsu online  (2026-12-08)

## Corpus Check
- 143 files · ~111,912 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 818 nodes · 1959 edges · 41 communities (36 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b44cce42`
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
- programs.ts
- CLAUDE.md
- site.ts
- app/page.tsx
- curriculumData.ts
- slugify
- parse.ts
- CareerFlip.tsx
- AdmissionSteps.tsx
- proxy.ts
- icons.tsx
- site
- mailer.ts
- ProgramLearning.tsx
- programme-faq.ts
- InnerPage.tsx
- SpecCore.tsx
- react
- FactsDrawer.tsx
- next
- layout.tsx
- ContentPage
- ProgramAdvantage.tsx
- FeeTabs.tsx

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 80 edges
2. `react` - 59 edges
3. `next` - 52 edges
4. `ArrowLink()` - 34 edges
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

## Communities (41 total, 5 thin omitted)

### Community 0 - "FacultyArticles.tsx"
Cohesion: 0.06
Nodes (41): Img, Card(), initials(), Item, ProgramFaculty(), avatar(), FacultyArticles(), FacultyCard() (+33 more)

### Community 1 - "Page.tsx"
Cohesion: 0.06
Nodes (24): CertFlip(), Pic, ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, isStepTitle() (+16 more)

### Community 2 - "CardSlider"
Cohesion: 0.14
Nodes (17): Latest change, swiper, body(), CareerShowcase(), Role, Card(), ElectiveGrid(), Item (+9 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ContactForm.tsx"
Cohesion: 0.17
Nodes (19): ContactForm(), empty, Phase, CallbackForm(), Phase, programmes, CountryPicker(), Flag() (+11 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.09
Nodes (30): Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, Tabs(), CardGrid(), Checklist(), ContactRow(), CtaLink(), DataTable() (+22 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (38): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+30 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.14
Nodes (13): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Update 2026-10-26 (latest) (+5 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.12
Nodes (28): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+20 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "programs.ts"
Cohesion: 0.23
Nodes (10): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), Program (+2 more)

### Community 16 - "site.ts"
Cohesion: 0.19
Nodes (11): Header(), Hit, MenuIcon(), UserIcon(), announcements, footerColumns, mainNav, moreNav (+3 more)

### Community 18 - "app/page.tsx"
Cohesion: 0.06
Nodes (47): Architecture, homeFaqs, HomePage(), About(), AboutBand(), aboutPhotos, Careers(), Faq() (+39 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 21 - "slugify"
Cohesion: 0.29
Nodes (6): slugify(), Sec(), withEyebrow(), headFor(), SectionHead, sectionHeads

### Community 22 - "parse.ts"
Cohesion: 0.17
Nodes (12): cleanBlocks(), isNote(), isQuote(), FaqList(), LeaderGrid(), asImg(), Faq, parseFaq() (+4 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 24 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 25 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 26 - "icons.tsx"
Cohesion: 0.22
Nodes (6): useEnquiry(), SideTabs(), base, P, PhoneIcon(), WhatsAppIcon()

### Community 27 - "site"
Cohesion: 0.33
Nodes (5): NpfWidget(), EnquiryModal(), EnquiryContext, EnquiryProvider(), site

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "ProgramLearning.tsx"
Cohesion: 0.31
Nodes (7): ICON, iconOf(), LearnItem, PHOTO, photoOf(), ProgramLearning(), TabFace()

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.08
Nodes (46): Accordion(), BlogIndex(), BlogPost(), Chunk, EnquireButton(), Flow(), isInternal(), Pic() (+38 more)

### Community 32 - "SpecCore.tsx"
Cohesion: 0.40
Nodes (3): SpecCore(), SPEC_EXTRAS, SpecExtra

### Community 33 - "react"
Cohesion: 0.15
Nodes (15): react, ICON_BY_SLUG, ICONS, MAP, P, Blogs(), MONTHS, ord() (+7 more)

### Community 34 - "FactsDrawer.tsx"
Cohesion: 0.40
Nodes (4): FactsDrawer(), OPEN_FACTS, rows, CloseIcon()

### Community 35 - "next"
Cohesion: 0.15
Nodes (8): next, app, { createServer }, handle, next, metadata, OG_IMAGE, SITE_URL

### Community 36 - "layout.tsx"
Cohesion: 0.16
Nodes (10): lenis, fontMain, metadata, RootLayout(), NavProgress(), mark(), NewTabLinks(), Preloader() (+2 more)

### Community 38 - "ContentPage"
Cohesion: 0.21
Nodes (19): Status, CareerFlip(), ClassApart(), LogoWall(), Pic(), Split(), Body(), careers() (+11 more)

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 272 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `FacultyArticles.tsx`, `Page.tsx`, `CardSlider`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `programs.ts`, `site.ts`, `app/page.tsx`, `curriculumData.ts`, `proxy.ts`, `icons.tsx`, `mailer.ts`, `ProgramLearning.tsx`, `InnerPage.tsx`, `react`, `layout.tsx`, `not-found.tsx`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `FacultyArticles.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06398730830248546 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `FacultyArticles.tsx`, `Page.tsx`, `CardSlider`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `programs.ts`, `site.ts`, `app/page.tsx`, `curriculumData.ts`, `parse.ts`, `CareerFlip.tsx`, `AdmissionSteps.tsx`, `icons.tsx`, `site`, `ProgramLearning.tsx`, `InnerPage.tsx`, `FactsDrawer.tsx`, `layout.tsx`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `InnerPage.tsx` to `FacultyArticles.tsx`, `react`, `ContactForm.tsx`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `app/page.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._