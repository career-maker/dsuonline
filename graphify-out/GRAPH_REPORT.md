# Graph Report - dsu online  (2026-12-01)

## Corpus Check
- 138 files · ~91,405 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 814 nodes · 2007 edges · 52 communities (44 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f9b976c`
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
- react
- DSU Online — CHECKPOINT (read this first in any new session)
- Deploy to Server (dsuonline.intersmarthosting.in)
- EnquiryProvider.tsx
- DSU Online website (Next.js)
- AGENTS.md
- server.js
- CLAUDE.md
- app/page.tsx
- home.ts
- curriculumData.ts
- specViews
- parse.ts
- CareerFlip.tsx
- InnerPage.tsx
- layout.tsx
- Footer.tsx
- mailer.ts
- Blogs.tsx
- programme-faq.ts
- ElectiveCombinator.tsx
- FacultyArticles.tsx
- Interactive.tsx
- icons.tsx
- CardSlider.tsx
- ProgramsBand.tsx
- Testimonials.tsx
- ContentPage
- Header.tsx
- next
- FactsDrawer.tsx
- ProgramAdvantage.tsx
- ProgramLearning.tsx
- Hero.tsx
- CertFlip.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx
- ProgramCurriculum.tsx
- AdmissionSteps.tsx
- SpecCore.tsx
- section-heads.ts

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 83 edges
2. `react` - 60 edges
3. `next` - 51 edges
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

## Communities (52 total, 8 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.18
Nodes (13): Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter(), cx(), P (+5 more)

### Community 1 - "Page.tsx"
Cohesion: 0.09
Nodes (17): ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, P, Props, Seg (+9 more)

### Community 2 - "CardSlider"
Cohesion: 0.26
Nodes (8): Latest change, body(), CareerShowcase(), Role, Item, ModuleCard(), ModuleCards(), CardSlider()

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (19): git(), lap(), local(), main(), optimize_image(), cfmail(), clean(), decode_mail() (+11 more)

### Community 4 - "ArrowLink"
Cohesion: 0.09
Nodes (44): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+36 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (35): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+27 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.12
Nodes (17): DocList(), FacultyShowcase(), highlight(), HIGHLIGHTS, LearningCards(), lsi, lsIcon(), RoleGrid() (+9 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "react"
Cohesion: 0.06
Nodes (48): gsap, react, feeRows, heroUsps, img(), InternationalLearners(), metadata, money() (+40 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.14
Nodes (13): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Update 2026-10-26 (latest) (+5 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "EnquiryProvider.tsx"
Cohesion: 0.36
Nodes (5): EnquiryContext, EnquiryProvider(), useEnquiry(), SideTabs(), PhoneIcon()

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 16 - "app/page.tsx"
Cohesion: 0.24
Nodes (15): Architecture, homeFaqs, HomePage(), About(), AboutBand(), Careers(), Hero(), Learning() (+7 more)

### Community 18 - "home.ts"
Cohesion: 0.10
Nodes (17): aboutPhotos, aboutCopy, aboutFeatures, aboutStats, awards, BentoTile, bentoTiles, blogs (+9 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.21
Nodes (12): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+4 more)

### Community 21 - "specViews"
Cohesion: 0.43
Nodes (8): Head(), careers(), isP(), specEyebrow(), specViews(), SubView(), parsePairs(), splitBullets()

### Community 22 - "parse.ts"
Cohesion: 0.27
Nodes (9): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+1 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (7): CareerFlip(), CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 25 - "InnerPage.tsx"
Cohesion: 0.05
Nodes (70): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+62 more)

### Community 26 - "layout.tsx"
Cohesion: 0.18
Nodes (8): lenis, fontMain, metadata, RootLayout(), NavProgress(), Preloader(), SmoothScroll(), TitleReveal()

### Community 27 - "Footer.tsx"
Cohesion: 0.30
Nodes (8): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), footerColumns

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 29 - "Blogs.tsx"
Cohesion: 0.24
Nodes (10): Blogs(), MONTHS, ord(), toSlide(), Arrow(), BlogSlider(), Slide, toIsoBlogDate() (+2 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "ElectiveCombinator.tsx"
Cohesion: 0.27
Nodes (7): Benefit(), Elective, ElectiveCombinator(), ICON, architectCopy, DUAL_PROGRAMMES, dualOn()

### Community 32 - "FacultyArticles.tsx"
Cohesion: 0.27
Nodes (9): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), realFaculty, articles (+1 more)

### Community 33 - "Interactive.tsx"
Cohesion: 0.25
Nodes (8): FaqList(), LeaderGrid(), Tabs(), DataTable(), curriculum(), flat(), leaders(), Faq

### Community 34 - "icons.tsx"
Cohesion: 0.15
Nodes (11): Faq(), CardCarousel(), Props, base, ChevronLeft(), ChevronRight(), P, PlayIcon() (+3 more)

### Community 35 - "CardSlider.tsx"
Cohesion: 0.29
Nodes (4): swiper, Card(), ElectiveGrid(), Item

### Community 36 - "ProgramsBand.tsx"
Cohesion: 0.25
Nodes (5): order, photos, Rect, Props, Rect

### Community 37 - "Testimonials.tsx"
Cohesion: 0.33
Nodes (3): tickerItems, iconSize, showAnnouncement

### Community 38 - "ContentPage"
Cohesion: 0.15
Nodes (24): slugify(), CardGrid(), Checklist(), ClassApart(), ContactRow(), CtaLink(), LogoWall(), OfficeCard() (+16 more)

### Community 39 - "Header.tsx"
Cohesion: 0.28
Nodes (7): react-dom, Header(), Hit, MenuIcon(), UserIcon(), mainNav, moreNav

### Community 40 - "next"
Cohesion: 0.47
Nodes (3): next, OG_IMAGE, SITE_URL

### Community 41 - "FactsDrawer.tsx"
Cohesion: 0.40
Nodes (3): FactsDrawer(), OPEN_FACTS, rows

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (11): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards, advantageLead (+3 more)

### Community 43 - "ProgramLearning.tsx"
Cohesion: 0.31
Nodes (7): ICON, iconOf(), LearnItem, PHOTO, photoOf(), ProgramLearning(), TabFace()

### Community 44 - "Hero.tsx"
Cohesion: 0.40
Nodes (3): first, slidePos, slideSize

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "ProgramFaculty.tsx"
Cohesion: 0.18
Nodes (12): Status, Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), Img, Card() (+4 more)

### Community 49 - "AdmissionSteps.tsx"
Cohesion: 0.28
Nodes (7): AdmissionSteps(), heading(), ic, icons, Step, StepCard(), wrap()

### Community 50 - "SpecCore.tsx"
Cohesion: 0.40
Nodes (3): SpecCore(), SPEC_EXTRAS, SpecExtra

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 276 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Testimonial.tsx`, `Page.tsx`, `ArrowLink`, `package.json`, `Kit.tsx`, `EnquiryProvider.tsx`, `app/page.tsx`, `home.ts`, `CareerFlip.tsx`, `InnerPage.tsx`, `layout.tsx`, `Footer.tsx`, `Blogs.tsx`, `ElectiveCombinator.tsx`, `FacultyArticles.tsx`, `Interactive.tsx`, `icons.tsx`, `CardSlider.tsx`, `ProgramsBand.tsx`, `Header.tsx`, `FactsDrawer.tsx`, `ProgramLearning.tsx`, `Hero.tsx`, `CertFlip.tsx`, `FeeTabs.tsx`, `ProgramCurriculum.tsx`, `AdmissionSteps.tsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0873015873015873 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `react`, `EnquiryProvider.tsx`, `server.js`, `home.ts`, `not-found.tsx`, `InnerPage.tsx`, `layout.tsx`, `Footer.tsx`, `mailer.ts`, `Blogs.tsx`, `ElectiveCombinator.tsx`, `FacultyArticles.tsx`, `icons.tsx`, `CardSlider.tsx`, `ProgramsBand.tsx`, `Testimonials.tsx`, `Header.tsx`, `ProgramAdvantage.tsx`, `ProgramLearning.tsx`, `Hero.tsx`, `CertFlip.tsx`, `ProgramFaculty.tsx`, `ProgramCurriculum.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `scrape.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06493506493506493 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `ProgramsBand.tsx`, `Kit.tsx`, `ContentPage`, `react`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `Hero.tsx`, `app/page.tsx`, `home.ts`, `InnerPage.tsx`, `Blogs.tsx`, `ElectiveCombinator.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._