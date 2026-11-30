# Graph Report - dsu online  (2026-11-30)

## Corpus Check
- 136 files · ~90,670 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 808 nodes · 1988 edges · 53 communities (48 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fbad56d2`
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
- InnerPage.tsx
- README.md
- AGENTS.md
- next
- CLAUDE.md
- Testimonials.tsx
- home.ts
- curriculumData.ts
- app/page.tsx
- specViews
- parse.ts
- CareerFlip.tsx
- content.ts
- layout.tsx
- Hero.tsx
- mailer.ts
- Blogs.tsx
- programme-faq.ts
- ElectiveCombinator.tsx
- FacultyArticles.tsx
- structure.ts
- icons.tsx
- Footer.tsx
- ProgramAbout.tsx
- Blog.tsx
- ContentPage
- Header.tsx
- ProgramsBand.tsx
- programs.ts
- ProgramAdvantage.tsx
- ProgramLearning.tsx
- react
- ProgramHero.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx
- CardSlider.tsx
- AdmissionSteps.tsx
- SpecCore.tsx
- About.tsx
- withEyebrow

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

## Communities (53 total, 5 thin omitted)

### Community 0 - "EmiCalculator.tsx"
Cohesion: 0.31
Nodes (7): EMI_TENURES, EmiCalculator(), inr(), PG, Plan, plansFor(), ScratchCard()

### Community 1 - "Page.tsx"
Cohesion: 0.07
Nodes (21): ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, P, Props, Seg (+13 more)

### Community 2 - "CardSlider"
Cohesion: 0.43
Nodes (5): Latest change, body(), CareerShowcase(), Role, CardSlider()

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (19): git(), lap(), local(), main(), optimize_image(), cfmail(), clean(), decode_mail() (+11 more)

### Community 4 - "ArrowLink"
Cohesion: 0.10
Nodes (41): ContactForm(), empty, Phase, criteria(), iconOf(), ProgramEligibility(), FIELDS, Phase (+33 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.10
Nodes (25): Tabs(), CardGrid(), Checklist(), ContactRow(), CtaLink(), DataTable(), DocList(), FacultyShowcase() (+17 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.08
Nodes (38): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+30 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.13
Nodes (14): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS (do top item first when the user says "continue"), Open questions asked earlier (defaults used), Run locally, Status (+6 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "InnerPage.tsx"
Cohesion: 0.17
Nodes (16): Accordion(), EnquireButton(), Flow(), isInternal(), Pic(), Qa(), isFaq(), isStep() (+8 more)

### Community 12 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 14 - "next"
Cohesion: 0.15
Nodes (7): next, app, { createServer }, handle, next, CertFlip(), Pic

### Community 16 - "Testimonials.tsx"
Cohesion: 0.33
Nodes (3): tickerItems, iconSize, showAnnouncement

### Community 18 - "home.ts"
Cohesion: 0.13
Nodes (13): articles, awards, BentoTile, blogs, careerTabs, certifications, faculty, faqs (+5 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.16
Nodes (14): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+6 more)

### Community 20 - "app/page.tsx"
Cohesion: 0.29
Nodes (11): Architecture, homeFaqs, HomePage(), About(), AboutBand(), Careers(), Faq(), Hero() (+3 more)

### Community 21 - "specViews"
Cohesion: 0.27
Nodes (9): wrap(), Head(), Item, ModuleCard(), ModuleCards(), specEyebrow(), specViews(), SubView() (+1 more)

### Community 22 - "parse.ts"
Cohesion: 0.26
Nodes (10): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+2 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 25 - "content.ts"
Cohesion: 0.17
Nodes (21): base, sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams(), Params, resolve() (+13 more)

### Community 26 - "layout.tsx"
Cohesion: 0.18
Nodes (8): fontMain, metadata, RootLayout(), FactsDrawer(), NavProgress(), Preloader(), SmoothScroll(), TitleReveal()

### Community 27 - "Hero.tsx"
Cohesion: 0.40
Nodes (3): first, slidePos, slideSize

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
Cohesion: 0.20
Nodes (10): Benefit(), Elective, ElectiveCombinator(), ICON, EnquiryContext, EnquiryProvider(), useEnquiry(), SideTabs() (+2 more)

### Community 32 - "FacultyArticles.tsx"
Cohesion: 0.33
Nodes (7): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, toIsoDate(), Icon(), realFaculty

### Community 33 - "structure.ts"
Cohesion: 0.23
Nodes (11): endsSentence(), facts(), group(), Heading, Img, isHead(), isQuote(), isTitle() (+3 more)

### Community 34 - "icons.tsx"
Cohesion: 0.08
Nodes (26): FaqList(), LeaderGrid(), Faq, Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent() (+18 more)

### Community 35 - "Footer.tsx"
Cohesion: 0.30
Nodes (8): BROCHURE, BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), footerColumns

### Community 37 - "Blog.tsx"
Cohesion: 0.35
Nodes (8): InnerRoute(), BlogIndex(), BlogPost(), Chunk, CtaBand(), InnerHero(), InnerPage(), brochureHref()

### Community 38 - "ContentPage"
Cohesion: 0.14
Nodes (28): CareerFlip(), slugify(), ClassApart(), LearningCards(), LogoWall(), lsIcon(), Pic(), Sec() (+20 more)

### Community 39 - "Header.tsx"
Cohesion: 0.27
Nodes (8): react-dom, Header(), Hit, CloseIcon(), MenuIcon(), UserIcon(), mainNav, moreNav

### Community 40 - "ProgramsBand.tsx"
Cohesion: 0.18
Nodes (11): Learning(), order, photos, ProgramsBand(), Rect, VideoTile(), FramedImage(), Props (+3 more)

### Community 41 - "programs.ts"
Cohesion: 0.24
Nodes (6): groups, metadata, SitemapPage(), Program, Specialization, specializationHref()

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.28
Nodes (7): Card(), Ico(), P, ProgramAdvantage(), advantageBanner, AdvantageCard, advantageCards

### Community 43 - "ProgramLearning.tsx"
Cohesion: 0.31
Nodes (7): ICON, iconOf(), LearnItem, PHOTO, photoOf(), ProgramLearning(), TabFace()

### Community 44 - "react"
Cohesion: 0.25
Nodes (5): react, ICON_BY_SLUG, ICONS, OPEN_FACTS, rows

### Community 45 - "ProgramHero.tsx"
Cohesion: 0.33
Nodes (5): ProgramHero(), ProgramHeroProps, StatNumber(), Counter(), heroSlides

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

### Community 47 - "ProgramFaculty.tsx"
Cohesion: 0.21
Nodes (10): Update 2026-11-12: shared programme hero template, Update: common sections + specialization template, FacultyGrid(), StoryCards(), Img, Card(), initials(), Item (+2 more)

### Community 48 - "CardSlider.tsx"
Cohesion: 0.29
Nodes (4): swiper, Card(), ElectiveGrid(), Item

### Community 49 - "AdmissionSteps.tsx"
Cohesion: 0.32
Nodes (6): AdmissionSteps(), heading(), ic, icons, Step, StepCard()

### Community 50 - "SpecCore.tsx"
Cohesion: 0.40
Nodes (3): SpecCore(), SPEC_EXTRAS, SpecExtra

### Community 51 - "About.tsx"
Cohesion: 0.33
Nodes (4): aboutPhotos, aboutCopy, aboutFeatures, aboutStats

### Community 52 - "withEyebrow"
Cohesion: 0.40
Nodes (4): withEyebrow(), headFor(), SectionHead, sectionHeads

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 273 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `EmiCalculator.tsx`, `Page.tsx`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `InnerPage.tsx`, `next`, `home.ts`, `curriculumData.ts`, `CareerFlip.tsx`, `layout.tsx`, `Hero.tsx`, `Blogs.tsx`, `ElectiveCombinator.tsx`, `FacultyArticles.tsx`, `icons.tsx`, `Footer.tsx`, `Blog.tsx`, `Header.tsx`, `ProgramsBand.tsx`, `ProgramLearning.tsx`, `ProgramHero.tsx`, `FeeTabs.tsx`, `CardSlider.tsx`, `AdmissionSteps.tsx`, `About.tsx`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0748663101604278 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Page.tsx`, `CardSlider`, `ArrowLink`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `InnerPage.tsx`, `Testimonials.tsx`, `home.ts`, `curriculumData.ts`, `not-found.tsx`, `content.ts`, `layout.tsx`, `Hero.tsx`, `mailer.ts`, `Blogs.tsx`, `ElectiveCombinator.tsx`, `FacultyArticles.tsx`, `icons.tsx`, `Footer.tsx`, `ProgramAbout.tsx`, `Blog.tsx`, `Header.tsx`, `ProgramsBand.tsx`, `programs.ts`, `ProgramAdvantage.tsx`, `ProgramLearning.tsx`, `ProgramHero.tsx`, `ProgramFaculty.tsx`, `CardSlider.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `scrape.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06493506493506493 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `icons.tsx`, `Blog.tsx`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `InnerPage.tsx`, `ProgramsBand.tsx`, `ProgramHero.tsx`, `About.tsx`, `app/page.tsx`, `Hero.tsx`, `Blogs.tsx`, `ElectiveCombinator.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._