# Graph Report - dsu online  (2026-12-19)

## Corpus Check
- 145 files · ~119,072 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 56 file(s) not represented in the graph (top: .scss 53, (none) 2, .ico 1)

## Summary
- 826 nodes · 1980 edges · 40 communities (33 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3d16d410`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Testimonial.tsx
- Page.tsx
- EnquiryProvider.tsx
- scrape.py
- specViews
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
- FacultyArticles.tsx
- app/page.tsx
- curriculumData.ts
- faculty
- parse.ts
- ProgramAbout.tsx
- site.ts
- proxy.ts
- icons.tsx
- react
- mailer.ts
- section-heads.ts
- programme-faq.ts
- InnerPage.tsx
- CardSlider
- server.js
- next
- ContentPage
- ProgramAdvantage.tsx
- Interactive.tsx
- FeeTabs.tsx

## God Nodes (most connected - your core abstractions)
1. `ContentPage()` - 81 edges
2. `react` - 61 edges
3. `next` - 52 edges
4. `ArrowLink()` - 36 edges
5. `CardSlider()` - 20 edges
6. `ChevronRight()` - 18 edges
7. `Flow()` - 16 edges
8. `compilerOptions` - 16 edges
9. `DSU Online — CHECKPOINT (read this first in any new session)` - 16 edges
10. `InnerHero()` - 15 edges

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

## Communities (40 total, 7 thin omitted)

### Community 0 - "Testimonial.tsx"
Cohesion: 0.12
Nodes (20): Avatar(), AvatarFallback(), AvatarImage(), Card(), CardContent(), CardFooter(), cx(), P (+12 more)

### Community 1 - "Page.tsx"
Cohesion: 0.08
Nodes (20): ADMISSION_PHOTOS, BANNERS, BANNERS_MOBILE, contactSocial, ELECTIVE_PHOTOS, LEADER_DETAIL, P, PROGS (+12 more)

### Community 2 - "EnquiryProvider.tsx"
Cohesion: 0.24
Nodes (7): EnquireButton(), EnquiryContext, useEnquiry(), SideTabs(), PhoneIcon(), WhatsAppIcon(), brochureWidget

### Community 3 - "scrape.py"
Cohesion: 0.06
Nodes (20): git(), lap(), curl(), local(), main(), optimize_image(), cfmail(), clean() (+12 more)

### Community 4 - "specViews"
Cohesion: 0.36
Nodes (9): CareerFlip(), Head(), careers(), isP(), specEyebrow(), specViews(), SubView(), parsePairs() (+1 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (36): eslintConfig, dependencies, gsap, lenis, next, nodemailer, react, react-dom (+28 more)

### Community 6 - "Kit.tsx"
Cohesion: 0.11
Nodes (22): CardGrid(), Checklist(), ContactRow(), CtaLink(), DocList(), FacultyShowcase(), highlight(), HIGHLIGHTS (+14 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "international-learners/page.tsx"
Cohesion: 0.06
Nodes (58): gsap, feeRows, heroUsps, img(), InternationalLearners(), metadata, money(), RATE (+50 more)

### Community 9 - "DSU Online — CHECKPOINT (read this first in any new session)"
Cohesion: 0.14
Nodes (13): 2026-10-30 inner-page photos, 2026-11-18 Dual specialisation, DSU Online — CHECKPOINT (read this first in any new session), Latest commits (newest last), NEXT STEPS, Open questions asked earlier (defaults used), Run locally, Status (+5 more)

### Community 10 - "Deploy to Server (dsuonline.intersmarthosting.in)"
Cohesion: 0.33
Nodes (5): Crawling & Beta Stage (SEO), Deploy to Server (dsuonline.intersmarthosting.in), Notes, Quick Deploy Command, SSH & Server Details (For Any AI Agent / Developer)

### Community 11 - "content.ts"
Cohesion: 0.09
Nodes (32): Update 2026-10-27 (QA-issue round, new account), groups, metadata, SitemapPage(), sitemap(), bannerBlurb(), bannerDuration(), BLURB_OVERRIDES (+24 more)

### Community 12 - "DSU Online website (Next.js)"
Cohesion: 0.33
Nodes (5): Configuration (`.env.production`), Deploy, DSU Online website (Next.js), Requirements, Update

### Community 14 - "programs.ts"
Cohesion: 0.25
Nodes (9): BrochureForm(), Footer(), FooterGroup(), subscribe(), ChevronDown(), DownloadIcon(), Program, programs (+1 more)

### Community 16 - "FacultyArticles.tsx"
Cohesion: 0.09
Nodes (27): Card(), initials(), Item, Blogs(), MONTHS, ord(), toSlide(), Arrow() (+19 more)

### Community 18 - "app/page.tsx"
Cohesion: 0.06
Nodes (48): Architecture, homeFaqs, HomePage(), About(), AboutBand(), aboutPhotos, Careers(), Faq() (+40 more)

### Community 19 - "curriculumData.ts"
Cohesion: 0.17
Nodes (13): bad, buildCurriculum(), CurData, CurElective, CurRow, CurSem, fix(), LETTERS (+5 more)

### Community 21 - "faculty"
Cohesion: 0.40
Nodes (6): Update: common sections + specialization template, FacultyGrid(), StoryCards(), faculty(), ProgramFaculty(), TestimonialGrid()

### Community 22 - "parse.ts"
Cohesion: 0.18
Nodes (12): cleanBlocks(), isNote(), isQuote(), asImg(), Faq, Img, parseFaq(), parseFaqByQuestionMarks() (+4 more)

### Community 24 - "site.ts"
Cohesion: 0.20
Nodes (9): announcements, footerColumns, mainNav, moreNav, NavLink, showAnnouncement, showFacultyInsights, showHomeBlogs (+1 more)

### Community 25 - "proxy.ts"
Cohesion: 0.40
Nodes (3): legacyRedirects, config, map

### Community 26 - "icons.tsx"
Cohesion: 0.19
Nodes (8): react-dom, Header(), Hit, base, CloseIcon(), MenuIcon(), P, UserIcon()

### Community 27 - "react"
Cohesion: 0.12
Nodes (8): react, Pic, ICON_BY_SLUG, ICONS, NpfWidget(), MAP, P, EnquiryModal()

### Community 28 - "mailer.ts"
Cohesion: 0.21
Nodes (16): nextConfig, clean(), hits, limited(), POST(), adminMail(), Enquiry, esc() (+8 more)

### Community 30 - "programme-faq.ts"
Cohesion: 0.40
Nodes (4): faqFor(), FaqInput, FaqItem, rupees()

### Community 31 - "InnerPage.tsx"
Cohesion: 0.08
Nodes (43): InnerRoute(), Accordion(), BlogIndex(), BlogPost(), Chunk, Flow(), isInternal(), Pic() (+35 more)

### Community 32 - "CardSlider"
Cohesion: 0.06
Nodes (34): Latest change, swiper, AdmissionSteps(), heading(), ic, icons, Step, StepCard() (+26 more)

### Community 35 - "server.js"
Cohesion: 0.33
Nodes (4): app, { createServer }, handle, next

### Community 36 - "next"
Cohesion: 0.17
Nodes (11): next, fontMain, metadata, RootLayout(), EnquiryProvider(), NavProgress(), mark(), NewTabLinks() (+3 more)

### Community 38 - "ContentPage"
Cohesion: 0.13
Nodes (27): CertFlip(), slugify(), ClassApart(), LogoWall(), Pic(), Sec(), Split(), Body() (+19 more)

### Community 42 - "ProgramAdvantage.tsx"
Cohesion: 0.17
Nodes (10): Card(), Ico(), P, advantageBanner, AdvantageCard, advantageCards, advantageLead, advantageTitle (+2 more)

### Community 45 - "Interactive.tsx"
Cohesion: 0.24
Nodes (9): FaqList(), LeaderDetail, LeaderGrid(), short(), Tabs(), DataTable(), curriculum(), flat() (+1 more)

### Community 46 - "FeeTabs.tsx"
Cohesion: 0.43
Nodes (4): dash(), FeeTable(), feeTitle(), FeeTabs()

## Knowledge Gaps
- **6 isolated node(s):** `sass`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 274 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `CardSlider`, `Page.tsx`, `EnquiryProvider.tsx`, `Testimonial.tsx`, `next`, `error.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `Interactive.tsx`, `FeeTabs.tsx`, `programs.ts`, `FacultyArticles.tsx`, `app/page.tsx`, `curriculumData.ts`, `parse.ts`, `icons.tsx`, `InnerPage.tsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `ContentPage()` (e.g. with `Architecture` and `isP()`) actually correct?**
  _`ContentPage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sass`, `@types/node`, `@types/nodemailer` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Testimonial.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12298387096774194 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `Testimonial.tsx`, `Page.tsx`, `EnquiryProvider.tsx`, `package.json`, `Kit.tsx`, `international-learners/page.tsx`, `content.ts`, `programs.ts`, `FacultyArticles.tsx`, `app/page.tsx`, `curriculumData.ts`, `ProgramAbout.tsx`, `proxy.ts`, `icons.tsx`, `react`, `mailer.ts`, `InnerPage.tsx`, `CardSlider`, `server.js`, `error.tsx`, `ProgramAdvantage.tsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `Page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08465608465608465 - nodes in this community are weakly interconnected._
- **Why does `ArrowLink()` connect `InnerPage.tsx` to `EnquiryProvider.tsx`, `Kit.tsx`, `international-learners/page.tsx`, `DSU Online — CHECKPOINT (read this first in any new session)`, `FacultyArticles.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._