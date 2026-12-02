# Graph Report - dsu online  (2026-12-02)

## Corpus Check
- 142 files · ~92,329 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .scss 54, (none) 2, .ico 1)

## Summary
- 826 nodes · 2026 edges · 47 communities (41 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cf15f733`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Testimonial.tsx
- Page.tsx
- CardSlider
- scrape.py
- EnquiryModal.tsx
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
- FramedImage
- parse.ts
- CareerFlip.tsx
- ProgramAbout.tsx
- ArrowLink
- ElectiveCombinator.tsx
- Footer.tsx
- mailer.ts
- Blogs.tsx
- programme-faq.ts
- react
- FacultyArticles.tsx
- Header.tsx
- icons.tsx
- ElectiveGrid.tsx
- layout.tsx
- Testimonials.tsx
- ContentPage
- EmiCalculator.tsx
- server.js
- ProgramAdvantage.tsx
- ProgramLearning.tsx
- FeeTabs.tsx
- ProgramFaculty.tsx
- AdmissionSteps.tsx
- section-heads.ts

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
- `Latest change` --references--> `ProgramHero()`  [INFERRED]
  CHECKPOINT.md → src/components/inner/ProgramHero.tsx
- `Update 2026-10-27 (QA-issue round, new account)` --references--> `Testimonials()`  [INFERRED]
  CHECKPOINT.md → src/components/sections/home/Testimonials.tsx

## Import Cycles
- None detected.

## Communities (47 total, 6 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.32
Nodes (9): Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter(), cx(), P (+1 more)

### Community 1 - "Page.tsx"
Cohesion: 0.12
Nodes (19): FaqList(), LeaderGrid(), Tabs(), DataTable(), ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial (+11 more)

### Community 2 - "CardSlider"
Cohesion: 0.11
Nodes (22): Latest change, swiper, CareerFlip(), body(), CareerShowcase(), Role, Head(), Item (+14 more)

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "EnquiryModal.tsx"
Cohesion: 0.11
Nodes (37): ContactForm(), empty, Phase, FIELDS, Phase, ProgramGuidance(), QueryForm(), empty (+29 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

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
Cohesion: 0.12
Nodes (15): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+7 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "[...slug]/page.tsx"
Cohesion: 0.08
Nodes (30): groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), generateMetadata(), generateStaticParams() (+22 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 16 - "app/page.tsx"
Cohesion: 0.23
Nodes (9): homeFaqs, HomePage(), About(), Faq(), Hero(), Recognitions(), Testimonials(), WhyChoose() (+1 more)

### Community 18 - "home.ts"
Cohesion: 0.12
Nodes (16): StatNumber(), aboutPhotos, Counter(), aboutCopy, aboutFeatures, aboutStats, articles, BentoTile (+8 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "FramedImage"
Cohesion: 0.20
Nodes (9): Careers(), Learning(), VideoTile(), FramedImage(), Props, Rect, bentoTiles, careerTabs (+1 more)

### Community 22 - "parse.ts"
Cohesion: 0.27
Nodes (9): cleanBlocks(), isNote(), isQuote(), asImg(), parseFaq(), parseFaqByQuestionMarks(), parseQuotes(), Quote (+1 more)

### Community 23 - "CareerFlip.tsx"
Cohesion: 0.24
Nodes (6): CareerItem, IndustryItem, bizRows, careerIndustries, industriesFor(), norm()

### Community 25 - "ArrowLink"
Cohesion: 0.07
Nodes (49): InnerRoute(), Accordion(), BlogIndex(), BlogPost(), Chunk, EnquireButton(), Flow(), isInternal() (+41 more)

### Community 26 - "ElectiveCombinator.tsx"
Cohesion: 0.19
Nodes (10): Benefit(), Elective, ElectiveCombinator(), ICON, EnquiryContext, useEnquiry(), SideTabs(), PhoneIcon() (+2 more)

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

### Community 31 - "react"
Cohesion: 0.14
Nodes (6): next, react, Pic, ICON_BY_SLUG, ICONS, WhyItem

### Community 32 - "FacultyArticles.tsx"
Cohesion: 0.24
Nodes (10): avatar(), FacultyArticles(), FacultyCard(), FacultyCardData, FacultyStrip(), toIsoDate(), Icon(), realFaculty (+2 more)

### Community 33 - "Header.tsx"
Cohesion: 0.17
Nodes (11): react-dom, FactsDrawer(), OPEN_FACTS, rows, Header(), Hit, CloseIcon(), MenuIcon() (+3 more)

### Community 34 - "icons.tsx"
Cohesion: 0.15
Nodes (11): order, photos, ProgramsBand(), Rect, CardCarousel(), Props, base, ChevronLeft() (+3 more)

### Community 35 - "ElectiveGrid.tsx"
Cohesion: 0.50
Nodes (3): Card(), ElectiveGrid(), Item

### Community 36 - "layout.tsx"
Cohesion: 0.24
Nodes (8): fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), Preloader(), SmoothScroll(), TitleReveal()

### Community 37 - "Testimonials.tsx"
Cohesion: 0.17
Nodes (9): PlayIcon(), initialOf(), TestimonialShowcase(), tickerItems, showAnnouncement, B, homeTestimonials, Testimonial (+1 more)

### Community 38 - "ContentPage"
Cohesion: 0.13
Nodes (26): Architecture, CertFlip(), slugify(), ClassApart(), LogoWall(), Pic(), Sec(), Split() (+18 more)

### Community 39 - "EmiCalculator.tsx"
Cohesion: 0.31
Nodes (7): EMI_TENURES, EmiCalculator(), inr(), PG, Plan, plansFor(), ScratchCard()

### Community 40 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (10): Card(), Ico(), P, advantageBanner, AdvantageCard, advantageCards, advantageLead, advantageTitle (+2 more)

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

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 282 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `react` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `EnquiryModal.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `[...slug]/page.tsx`, `proxy.ts`, `app/page.tsx`, `home.ts`, `curriculumData.ts`, `FramedImage`, `ProgramAbout.tsx`, `ArrowLink`, `ElectiveCombinator.tsx`, `Footer.tsx`, `mailer.ts`, `Blogs.tsx`, `FacultyArticles.tsx`, `Header.tsx`, `icons.tsx`, `ElectiveGrid.tsx`, `layout.tsx`, `Testimonials.tsx`, `server.js`, `ProgramAdvantage.tsx`, `ProgramLearning.tsx`, `ProgramFaculty.tsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Testimonial.tsx`, `Page.tsx`, `CardSlider`, `EnquiryModal.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `app/page.tsx`, `home.ts`, `curriculumData.ts`, `FramedImage`, `CareerFlip.tsx`, `ArrowLink`, `ElectiveCombinator.tsx`, `Footer.tsx`, `Blogs.tsx`, `FacultyArticles.tsx`, `Header.tsx`, `icons.tsx`, `layout.tsx`, `Testimonials.tsx`, `EmiCalculator.tsx`, `ProgramLearning.tsx`, `FeeTabs.tsx`, `AdmissionSteps.tsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `CardSlider` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `ArrowLink` to `FacultyArticles.tsx`, `CardSlider`, `icons.tsx`, `EnquiryModal.tsx`, `Kit.tsx`, `ContentPage`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `ProgramAdvantage.tsx`, `app/page.tsx`, `home.ts`, `ElectiveCombinator.tsx`, `Blogs.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._