# Graph Report - dsu online  (2026-12-02)

## Corpus Check
- 142 files · ~114,323 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .scss 55, (none) 2, .ico 1)

## Summary
- 827 nodes · 2026 edges · 44 communities (38 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d58099b`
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
- [...slug]/page.tsx
- DSU Online website (Next.js)
- AGENTS.md
- proxy.ts
- CLAUDE.md
- app/page.tsx
- home.ts
- curriculumData.ts
- ProgramsBand.tsx
- parse.ts
- specViews
- ProgramAbout.tsx
- InnerPage.tsx
- ElectiveCombinator.tsx
- Footer.tsx
- mailer.ts
- react
- programme-faq.ts
- ProgramHero.tsx
- FacultyArticles.tsx
- icons.tsx
- EnquiryProvider.tsx
- next
- Icon
- ContentPage
- server.js
- ProgramAdvantage.tsx
- FeeTabs.tsx
- faculty
- InnerHero

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 83 edges
2. `react` - 60 edges
3. `next` - 53 edges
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
- `Latest change` --references--> `specEyebrow()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx
- `Architecture` --references--> `ReferPage()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/Page.tsx

## Import Cycles
- None detected.

## Communities (44 total, 6 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.18
Nodes (13): Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter(), cx(), P (+5 more)

### Community 1 - "Page.tsx"
Cohesion: 0.10
Nodes (17): FaqList(), Tabs(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, P (+9 more)

### Community 2 - "CardSlider"
Cohesion: 0.05
Nodes (38): Latest change, swiper, AdmissionSteps(), heading(), ic, icons, Step, StepCard() (+30 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "ArrowLink"
Cohesion: 0.09
Nodes (45): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+37 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (37): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+29 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.12
Nodes (20): CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), FacultyShowcase(), highlight(), HIGHLIGHTS (+12 more)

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

### Community 11 - "[...slug]/page.tsx"
Cohesion: 0.08
Nodes (31): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+23 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 16 - "app/page.tsx"
Cohesion: 0.16
Nodes (14): Architecture, homeFaqs, HomePage(), About(), AboutBand(), Blogs(), Faq(), first (+6 more)

### Community 18 - "home.ts"
Cohesion: 0.14
Nodes (13): aboutPhotos, aboutCopy, aboutFeatures, aboutStats, BentoTile, blogs, certifications, faculty (+5 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "ProgramsBand.tsx"
Cohesion: 0.15
Nodes (10): Careers(), order, photos, Rect, FramedImage(), Props, Rect, careerTabs (+2 more)

### Community 22 - "parse.ts"
Cohesion: 0.18
Nodes (12): cleanBlocks(), isNote(), isQuote(), asImg(), Faq, Img, parseFaq(), parseFaqByQuestionMarks() (+4 more)

### Community 23 - "specViews"
Cohesion: 0.24
Nodes (12): CareerFlip(), Head(), LearningCards(), lsIcon(), careers(), isP(), learningCards(), specEyebrow() (+4 more)

### Community 25 - "InnerPage.tsx"
Cohesion: 0.15
Nodes (24): Accordion(), Flow(), isInternal(), Pic(), Qa(), InnerPage(), isFaq(), isStep() (+16 more)

### Community 26 - "ElectiveCombinator.tsx"
Cohesion: 0.31
Nodes (6): Benefit(), Elective, ElectiveCombinator(), ICON, architectCopy, DUAL_PROGRAMMES

### Community 27 - "Footer.tsx"
Cohesion: 0.30
Nodes (8): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), footerColumns

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "react"
Cohesion: 0.09
Nodes (23): react, Pic, ICON_BY_SLUG, ICONS, EMI_TENURES, EmiCalculator(), inr(), PG (+15 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "ProgramHero.tsx"
Cohesion: 0.29
Nodes (6): ProgramHero(), ProgramHeroProps, StatNumber(), Counter(), brochureHref(), heroSlides

### Community 32 - "FacultyArticles.tsx"
Cohesion: 0.17
Nodes (15): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), ProgramsBand(), CardCarousel() (+7 more)

### Community 33 - "icons.tsx"
Cohesion: 0.14
Nodes (11): FactsDrawer(), OPEN_FACTS, rows, Header(), Hit, base, CloseIcon(), MenuIcon() (+3 more)

### Community 34 - "EnquiryProvider.tsx"
Cohesion: 0.36
Nodes (5): EnquireButton(), EnquiryContext, useEnquiry(), SideTabs(), PhoneIcon()

### Community 36 - "next"
Cohesion: 0.19
Nodes (9): next, fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), Preloader(), SmoothScroll() (+1 more)

### Community 37 - "Icon"
Cohesion: 0.22
Nodes (9): Learning(), Testimonials(), VideoTile(), Icon(), PlayIcon(), initialOf(), TestimonialShowcase(), bentoTiles (+1 more)

### Community 38 - "ContentPage"
Cohesion: 0.15
Nodes (22): CertFlip(), LeaderGrid(), ClassApart(), DataTable(), LogoWall(), Pic(), Split(), Body() (+14 more)

### Community 40 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "faculty"
Cohesion: 0.40
Nodes (5): Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), TestimonialGrid()

### Community 52 - "InnerHero"
Cohesion: 0.19
Nodes (14): InnerRoute(), BlogIndex(), BlogPost(), slugify(), CtaBand(), InnerHero(), Sec(), LegalPage() (+6 more)

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 283 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `[...slug]/page.tsx`, `proxy.ts`, `app/page.tsx`, `home.ts`, `curriculumData.ts`, `ProgramsBand.tsx`, `ProgramAbout.tsx`, `InnerPage.tsx`, `ElectiveCombinator.tsx`, `Footer.tsx`, `mailer.ts`, `react`, `ProgramHero.tsx`, `FacultyArticles.tsx`, `icons.tsx`, `EnquiryProvider.tsx`, `not-found.tsx`, `Icon`, `server.js`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `[...slug]/page.tsx`, `app/page.tsx`, `home.ts`, `curriculumData.ts`, `ProgramsBand.tsx`, `parse.ts`, `InnerPage.tsx`, `ElectiveCombinator.tsx`, `Footer.tsx`, `ProgramHero.tsx`, `FacultyArticles.tsx`, `icons.tsx`, `EnquiryProvider.tsx`, `next`, `Icon`, `FeeTabs.tsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `CardSlider` be split into smaller, more focused modules?**
  _Cohesion score 0.05084745762711865 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `EnquiryProvider.tsx`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `[...slug]/page.tsx`, `app/page.tsx`, `home.ts`, `InnerHero`, `ProgramsBand.tsx`, `InnerPage.tsx`, `ElectiveCombinator.tsx`, `react`, `ProgramHero.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._