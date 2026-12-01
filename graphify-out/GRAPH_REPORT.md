# Graph Report - dsu online  (2026-12-01)

## Corpus Check
- 141 files · ~92,189 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 823 nodes · 2020 edges · 45 communities (37 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7826c34f`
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
- international-learners/page.tsx
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- ProgramHero.tsx
- DSU Online website (Next.js)
- AGENTS.md
- proxy.ts
- CLAUDE.md
- app/page.tsx
- home.ts
- curriculumData.ts
- Learning.tsx
- parse.ts
- CareerFlip.tsx
- ProgramAbout.tsx
- InnerPage.tsx
- next
- programs.ts
- mailer.ts
- react
- programme-faq.ts
- FacultyArticles.tsx
- Interactive.tsx
- icons.tsx
- CardSlider.tsx
- ProgramsBand.tsx
- Testimonials.tsx
- ContentPage
- ProgramAdvantage.tsx
- ProgramLearning.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx
- AdmissionSteps.tsx
- SpecCore.tsx
- section-heads.ts

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 83 edges
2. `react` - 60 edges
3. `next` - 52 edges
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
- `Update 2026-10-28` --references--> `ArrowLink()`  [INFERRED]
  CHECKPOINT.md → src/components/ui/ArrowLink.tsx
- `Latest change` --references--> `specEyebrow()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Status` --references--> `faculty()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (45 total, 8 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.18
Nodes (13): Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter(), cx(), P (+5 more)

### Community 1 - "Page.tsx"
Cohesion: 0.07
Nodes (21): CertFlip(), Pic, ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, isStepTitle() (+13 more)

### Community 2 - "CardSlider"
Cohesion: 0.26
Nodes (8): Latest change, body(), CareerShowcase(), Role, Item, ModuleCard(), ModuleCards(), CardSlider()

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ArrowLink"
Cohesion: 0.08
Nodes (47): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+39 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (38): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+30 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.11
Nodes (24): CardGrid(), Checklist(), ClassApart(), ContactRow(), CtaLink(), DocList(), FacultyShowcase(), highlight() (+16 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.09
Nodes (37): feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE, tints (+29 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.17
Nodes (11): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Update 2026-10-26 (latest) (+3 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "ProgramHero.tsx"
Cohesion: 0.39
Nodes (4): ProgramHero(), ProgramHeroProps, StatNumber(), Counter()

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 16 - "app/page.tsx"
Cohesion: 0.25
Nodes (15): Architecture, homeFaqs, HomePage(), About(), AboutBand(), Careers(), Faq(), Hero() (+7 more)

### Community 18 - "home.ts"
Cohesion: 0.09
Nodes (20): first, slidePos, slideSize, aboutCopy, aboutFeatures, aboutStats, articles, awards (+12 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 22 - "parse.ts"
Cohesion: 0.24
Nodes (10): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+2 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 25 - "InnerPage.tsx"
Cohesion: 0.07
Nodes (63): Update 2026-10-27 (QA-issue round, new account), groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata() (+55 more)

### Community 26 - "next"
Cohesion: 0.05
Nodes (35): next, app, { createServer }, handle, next, fontMain, metadata, RootLayout() (+27 more)

### Community 27 - "programs.ts"
Cohesion: 0.21
Nodes (10): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), Program (+2 more)

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "react"
Cohesion: 0.10
Nodes (22): react, ICON_BY_SLUG, ICONS, EMI_TENURES, EmiCalculator(), inr(), PG, Plan (+14 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 32 - "FacultyArticles.tsx"
Cohesion: 0.31
Nodes (8): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), realFaculty, useLoopCarousel()

### Community 33 - "Interactive.tsx"
Cohesion: 0.25
Nodes (8): FaqList(), LeaderGrid(), Tabs(), DataTable(), curriculum(), flat(), leaders(), Faq

### Community 34 - "icons.tsx"
Cohesion: 0.16
Nodes (10): CardCarousel(), Props, base, ChevronLeft(), ChevronRight(), P, PlayIcon(), CarouselControls() (+2 more)

### Community 35 - "CardSlider.tsx"
Cohesion: 0.29
Nodes (4): swiper, Card(), ElectiveGrid(), Item

### Community 36 - "ProgramsBand.tsx"
Cohesion: 0.25
Nodes (5): order, photos, Rect, Props, Rect

### Community 38 - "ContentPage"
Cohesion: 0.20
Nodes (22): Status, CareerFlip(), slugify(), Head(), Sec(), Split(), Body(), careers() (+14 more)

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
Nodes (10): Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, FacultyGrid(), StoryCards(), Img, Card(), initials(), Item (+2 more)

### Community 49 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 50 - "SpecCore.tsx"
Cohesion: 0.40
Nodes (3): SpecCore(), SPEC_EXTRAS, SpecExtra

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 280 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Testimonial.tsx`, `Page.tsx`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `ProgramHero.tsx`, `app/page.tsx`, `home.ts`, `curriculumData.ts`, `Learning.tsx`, `CareerFlip.tsx`, `InnerPage.tsx`, `next`, `programs.ts`, `FacultyArticles.tsx`, `Interactive.tsx`, `icons.tsx`, `CardSlider.tsx`, `ProgramsBand.tsx`, `ProgramLearning.tsx`, `FeeTabs.tsx`, `AdmissionSteps.tsx`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07386363636363637 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `ProgramHero.tsx`, `proxy.ts`, `app/page.tsx`, `home.ts`, `curriculumData.ts`, `ProgramAbout.tsx`, `InnerPage.tsx`, `programs.ts`, `mailer.ts`, `react`, `FacultyArticles.tsx`, `icons.tsx`, `CardSlider.tsx`, `ProgramsBand.tsx`, `Testimonials.tsx`, `ProgramAdvantage.tsx`, `ProgramLearning.tsx`, `ProgramFaculty.tsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `scrape.py` be split into smaller, more focused modules?**
  _Cohesion score 0.061952074810052604 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `ProgramsBand.tsx`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `ProgramHero.tsx`, `app/page.tsx`, `home.ts`, `InnerPage.tsx`, `next`, `react`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._