# Graph Report - dsu online  (2026-11-30)

## Corpus Check
- 137 files · ~90,986 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 811 nodes · 1990 edges · 42 communities (35 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f1c1ab3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EmiCalculator.tsx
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
- EnquiryProvider.tsx
- DSU Online website (Next.js)
- AGENTS.md
- next
- CLAUDE.md
- ModuleCards.tsx
- app/page.tsx
- curriculumData.ts
- specViews
- parse.ts
- CareerFlip.tsx
- InnerPage.tsx
- layout.tsx
- mailer.ts
- Blogs.tsx
- programme-faq.ts
- ElectiveCombinator.tsx
- react
- ProgramAbout.tsx
- ContentPage
- Header.tsx
- ProgramAdvantage.tsx
- ProgramLearning.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx
- AdmissionSteps.tsx
- CardSlider.tsx
- section-heads.ts

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 83 edges
2. `react` - 60 edges
3. `next` - 50 edges
4. `ArrowLink()` - 44 edges
5. `CardSlider()` - 22 edges
6. `Icon()` - 18 edges
7. `ChevronRight()` - 18 edges
8. `Flow()` - 16 edges
9. `compilerOptions` - 16 edges
10. `DSU Online — CHECKPOINT (read this first in any new session)` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Update 2026-10-26 (latest)` --references--> `flat()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Status` --references--> `faculty()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Update 2026-10-28` --references--> `ArrowLink()`  [INFERRED]
  CHECKPOINT.md → src/components/ui/ArrowLink.tsx
- `Latest change` --references--> `ModuleCards()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/ModuleCards.tsx
- `Latest change` --references--> `specEyebrow()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (42 total, 7 thin omitted)

### Community 0 - "EmiCalculator.tsx"
Cohesion: 0.31
Nodes (7): EMI_TENURES, EmiCalculator(), inr(), PG, Plan, plansFor(), ScratchCard()

### Community 1 - "Page.tsx"
Cohesion: 0.09
Nodes (22): FaqList(), LeaderGrid(), Tabs(), DataTable(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial (+14 more)

### Community 2 - "CardSlider"
Cohesion: 0.22
Nodes (9): Latest change, body(), CareerShowcase(), Role, Card(), ElectiveGrid(), Item, ProgramHero() (+1 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (19): git(), lap(), local(), main(), optimize_image(), cfmail(), clean(), decode_mail() (+11 more)

### Community 4 - "ArrowLink"
Cohesion: 0.08
Nodes (46): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+38 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (35): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+27 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.11
Nodes (22): CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), FacultyShowcase(), highlight(), HIGHLIGHTS (+14 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (38): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+30 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.12
Nodes (15): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS (do top item first when the user says "continue"), Open questions asked earlier (defaults used), Run locally, Status (+7 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "EnquiryProvider.tsx"
Cohesion: 0.36
Nodes (5): EnquireButton(), EnquiryContext, useEnquiry(), SideTabs(), PhoneIcon()

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "next"
Cohesion: 0.17
Nodes (6): next, app, { createServer }, handle, next, Pic

### Community 16 - "ModuleCards.tsx"
Cohesion: 0.50
Nodes (3): Item, ModuleCard(), ModuleCards()

### Community 18 - "app/page.tsx"
Cohesion: 0.05
Nodes (54): Architecture, homeFaqs, HomePage(), StatNumber(), About(), AboutBand(), aboutPhotos, Careers() (+46 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "specViews"
Cohesion: 0.24
Nodes (12): CareerFlip(), Head(), LearningCards(), lsIcon(), careers(), isP(), learningCards(), specEyebrow() (+4 more)

### Community 22 - "parse.ts"
Cohesion: 0.27
Nodes (9): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+1 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 25 - "InnerPage.tsx"
Cohesion: 0.06
Nodes (59): base, groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata() (+51 more)

### Community 26 - "layout.tsx"
Cohesion: 0.13
Nodes (12): lenis, fontMain, metadata, RootLayout(), EnquiryProvider(), FactsDrawer(), OPEN_FACTS, rows (+4 more)

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "Blogs.tsx"
Cohesion: 0.23
Nodes (11): Blogs(), MONTHS, ord(), toSlide(), Arrow(), BlogSlider(), Slide, toIsoBlogDate() (+3 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "ElectiveCombinator.tsx"
Cohesion: 0.31
Nodes (6): Benefit(), Elective, ElectiveCombinator(), ICON, architectCopy, DUAL_PROGRAMMES

### Community 34 - "react"
Cohesion: 0.07
Nodes (36): react, ICON_BY_SLUG, ICONS, Faq, BROCHURE, BrochureForm(), Footer(), FooterGroup() (+28 more)

### Community 38 - "ContentPage"
Cohesion: 0.15
Nodes (24): CertFlip(), slugify(), ClassApart(), LogoWall(), Pic(), Sec(), Split(), Body() (+16 more)

### Community 39 - "Header.tsx"
Cohesion: 0.28
Nodes (7): react-dom, Header(), Hit, MenuIcon(), UserIcon(), mainNav, moreNav

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 43 - "ProgramLearning.tsx"
Cohesion: 0.31
Nodes (7): ICON, iconOf(), LearnItem, PHOTO, photoOf(), ProgramLearning(), TabFace()

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "ProgramFaculty.tsx"
Cohesion: 0.21
Nodes (10): Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), Img, Card(), initials(), Item (+2 more)

### Community 49 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 50 - "CardSlider.tsx"
Cohesion: 0.29
Nodes (3): swiper, SPEC_EXTRAS, SpecExtra

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 276 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `EmiCalculator.tsx`, `Page.tsx`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `EnquiryProvider.tsx`, `next`, `app/page.tsx`, `curriculumData.ts`, `CareerFlip.tsx`, `InnerPage.tsx`, `layout.tsx`, `Blogs.tsx`, `ElectiveCombinator.tsx`, `Header.tsx`, `ProgramLearning.tsx`, `FeeTabs.tsx`, `AdmissionSteps.tsx`, `CardSlider.tsx`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08901515151515152 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `EnquiryProvider.tsx`, `app/page.tsx`, `curriculumData.ts`, `not-found.tsx`, `InnerPage.tsx`, `layout.tsx`, `mailer.ts`, `Blogs.tsx`, `ElectiveCombinator.tsx`, `react`, `ProgramAbout.tsx`, `Header.tsx`, `ProgramAdvantage.tsx`, `ProgramLearning.tsx`, `ProgramFaculty.tsx`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Should `scrape.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06493506493506493 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `CardSlider`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `EnquiryProvider.tsx`, `app/page.tsx`, `InnerPage.tsx`, `Blogs.tsx`, `ElectiveCombinator.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._