# Graph Report - dsu online  (2026-12-14)

## Corpus Check
- 146 files · ~118,512 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 830 nodes · 1988 edges · 41 communities (35 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `490829ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Testimonial.tsx
- Page.tsx
- CertFlip.tsx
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
- EnquiryProvider.tsx
- CLAUDE.md
- FacultyArticles.tsx
- app/page.tsx
- curriculumData.ts
- parse.ts
- CareerFlip.tsx
- site.ts
- proxy.ts
- icons.tsx
- react
- mailer.ts
- AdmissionSteps.tsx
- programme-faq.ts
- InnerPage.tsx
- CardSlider
- ProgramLearning.tsx
- server.js
- next
- ContentPage
- SpecCore.tsx
- ProgramAdvantage.tsx
- Interactive.tsx
- FeeTabs.tsx

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 81 edges
2. `react` - 62 edges
3. `next` - 52 edges
4. `ArrowLink()` - 36 edges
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
- `Status` --references--> `faculty()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ContentPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (41 total, 6 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.11
Nodes (22): FacultyShowcase(), FacultyStrip(), Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter() (+14 more)

### Community 1 - "Page.tsx"
Cohesion: 0.07
Nodes (22): ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, LEADER_DETAIL, P, PROGS (+14 more)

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
Cohesion: 0.09
Nodes (30): Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, CardGrid(), Checklist(), ClassApart(), ContactRow(), CtaLink(), DocList() (+22 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (37): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+29 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.18
Nodes (10): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Update 2026-10-28 (+2 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.09
Nodes (33): Update 2026-10-27 (QA-issue round, new account), groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), BLURB_OVERRIDES (+25 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "EnquiryProvider.tsx"
Cohesion: 0.18
Nodes (11): BrochureForm(), EnquiryContext, Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), brochureWidget (+3 more)

### Community 16 - "FacultyArticles.tsx"
Cohesion: 0.09
Nodes (27): Card(), initials(), Item, Blogs(), MONTHS, ord(), toSlide(), Arrow() (+19 more)

### Community 18 - "app/page.tsx"
Cohesion: 0.06
Nodes (49): Architecture, homeFaqs, HomePage(), StatNumber(), About(), AboutBand(), Careers(), Faq() (+41 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 22 - "parse.ts"
Cohesion: 0.18
Nodes (12): cleanBlocks(), isNote(), isQuote(), asImg(), Faq, Img, parseFaq(), parseFaqByQuestionMarks() (+4 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 24 - "site.ts"
Cohesion: 0.15
Nodes (14): react-dom, Header(), Hit, MenuIcon(), UserIcon(), announcements, footerColumns, mainNav (+6 more)

### Community 25 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 26 - "icons.tsx"
Cohesion: 0.23
Nodes (5): SideTabs(), base, P, PhoneIcon(), WhatsAppIcon()

### Community 27 - "react"
Cohesion: 0.19
Nodes (9): react, ICON_BY_SLUG, ICONS, NpfWidget(), EnquiryModal(), FactsDrawer(), OPEN_FACTS, rows (+1 more)

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.08
Nodes (46): InnerRoute(), Accordion(), BlogIndex(), BlogPost(), Chunk, EnquireButton(), Flow(), isInternal() (+38 more)

### Community 32 - "CardSlider"
Cohesion: 0.12
Nodes (21): Latest change, swiper, CareerFlip(), body(), CareerShowcase(), Role, Card(), ElectiveGrid() (+13 more)

### Community 33 - "ProgramLearning.tsx"
Cohesion: 0.31
Nodes (7): ICON, iconOf(), LearnItem, PHOTO, photoOf(), ProgramLearning(), TabFace()

### Community 35 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 36 - "next"
Cohesion: 0.17
Nodes (11): next, fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), mark(), NewTabLinks() (+3 more)

### Community 38 - "ContentPage"
Cohesion: 0.13
Nodes (22): Status, slugify(), LearningCards(), lsIcon(), Sec(), Split(), Body(), certificates() (+14 more)

### Community 39 - "SpecCore.tsx"
Cohesion: 0.40
Nodes (3): SpecCore(), SPEC_EXTRAS, SpecExtra

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 45 - "Interactive.tsx"
Cohesion: 0.22
Nodes (10): Update 2026-10-26 (latest), FaqList(), LeaderDetail, LeaderGrid(), short(), Tabs(), DataTable(), curriculum() (+2 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 277 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Testimonial.tsx`, `Page.tsx`, `CertFlip.tsx`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `EnquiryProvider.tsx`, `FacultyArticles.tsx`, `app/page.tsx`, `curriculumData.ts`, `parse.ts`, `CareerFlip.tsx`, `site.ts`, `icons.tsx`, `AdmissionSteps.tsx`, `InnerPage.tsx`, `CardSlider`, `ProgramLearning.tsx`, `next`, `error.tsx`, `Interactive.tsx`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Testimonial.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1140819964349376 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Testimonial.tsx`, `Page.tsx`, `CertFlip.tsx`, `ContactForm.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `EnquiryProvider.tsx`, `FacultyArticles.tsx`, `app/page.tsx`, `curriculumData.ts`, `site.ts`, `proxy.ts`, `icons.tsx`, `mailer.ts`, `InnerPage.tsx`, `CardSlider`, `ProgramLearning.tsx`, `server.js`, `error.tsx`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06984126984126984 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `InnerPage.tsx` to `ContactForm.tsx`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `FacultyArticles.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._