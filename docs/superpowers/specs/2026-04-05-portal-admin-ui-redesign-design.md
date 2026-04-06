# Portal And Admin UI Redesign Design

## 1. Goal

Redesign both the public portal and the admin console from the ground up without changing the existing color palette.

The redesign should follow two separate product personalities:

- Portal: independent-site style, brand-first, cinematic, editorial, restrained, culturally rooted
- Admin: high-efficiency operating console, with the portal structure clearly mapped into the editing experience

This spec is design-only. No implementation starts until the user reviews and approves this document.

---

## 2. Global Principles

### 2.1 Portal principles

- The portal should feel like a designed brand site, not a conventional corporate template.
- Homepage rhythm should prioritize narrative pacing over dense information.
- Cultural depth should be present, but not delivered in an academic or encyclopedia style.
- Static pages should read like editorial experiences, not blocks of CMS text.
- Navigation should stay minimal and calm.
- Existing colors stay as-is for now.

### 2.2 Admin principles

- The admin is not a generic CMS.
- The admin should map directly to the portal structure and the user’s mental model.
- Editing should feel like arranging real front-end pages, not editing abstract tables.
- Operational efficiency matters more than decorative UI.
- The dashboard should answer “what needs attention today?” before anything else.

---

## 3. Portal Information Architecture

Top-level navigation is intentionally simple and all first-level:

- Home
- About Fengyun
- Yingge Culture
- News
- Media
- Contact

Navigation behavior:

- Minimal horizontal navigation
- No dropdown menus
- Transparent floating navigation over the homepage hero
- Transitions into a solid header on scroll

---

## 4. Portal Homepage

### 4.1 Homepage direction

The homepage is a cinematic narrative independent-site homepage.

Chosen structure:

1. Split-story hero
2. Visual-first live proof section
3. Team story section
4. Lightweight Yingge culture introduction section with deeper-link CTA
5. Curated content section
6. Dual-layer closing section with statement + cooperation CTA

### 4.2 Homepage sections

#### Hero

- Chosen direction: split-story hero
- Left side: positioning statement, short supporting copy, primary CTAs, trust signals
- Right side: strong hero visual
- The hero should establish identity and momentum immediately

#### Live proof section

- Chosen direction: image-first proof section
- Large visual or video-led block
- Short proof statements and small CTA alongside the media
- Purpose: quickly establish real-world credibility

#### Team story section

- Introduces who Fengyun is as a team
- Focus on temperament, training, collective energy, youth expression
- This section should create memory, not just explain facts

#### Yingge culture lightweight section

- Lightweight introduction only
- Purpose is to spark interest and route users to the dedicated Yingge Culture page
- This section should not become a full cultural essay
- It should also reinforce that Yingge Culture is a first-class part of the site IA

#### Curated content section

- Highlights selected news/content
- Supports the idea that the team is active and current
- Acts as the bridge from brand narrative into deeper exploration

#### Final closing section

- Dual-layer closing
- First layer: short emotional statement
- Second layer: cooperation CTA
- Keeps brand tone while still supporting conversion

---

## 5. About Fengyun Page

### 5.1 Page role

This page is a brand-narrative plus team-proof page.

It should not feel like a resume page or a generic “about us” page.

### 5.2 Visual rhythm

- Chosen direction: alternating image-and-text rhythm
- The page should feel editorial and paced, not boxed and repetitive

### 5.3 Page structure

1. Team imagery + brand introduction
2. Fengyun’s origin story
3. Fengyun’s way of expression
4. Dual-column proof section
   - Left: team condition / training / internal state
   - Right: stage and event proof
5. Dual exit closing
   - Link to Yingge Culture
   - Link to Contact

### 5.4 Interaction principle

- This page should build identification and emotional clarity
- It should not behave like a direct conversion page

---

## 6. Yingge Culture Page

### 6.1 Page role

This page is not a textbook page and not a museum archive page.

It should be a contemporary cultural understanding page:

- emotionally engaging first
- interpretive second
- relevant to the present
- connected back to Fengyun at the end

### 6.2 Page structure

1. Visual-first opening
2. Where Yingge’s force comes from
3. What Yingge is
4. Why it still matters today
5. How Fengyun understands and presents Yingge
6. Dual exit closing
   - Link to About Fengyun
   - Link to Media

---

## 7. News

### 7.1 News listing page

Chosen direction: hybrid editorial page

The page should combine:

- a branded curated top section
- a clear article browsing experience below

### 7.2 News page structure

1. Top editorial feature area
   - chosen format: one main feature + two secondary features
2. Main article browse area
   - chosen format: left-side featured block + right-side compact list
3. Right-side list style
   - chosen format: thumbnail + summary list

### 7.3 News article page

Chosen direction: hybrid reading page

- Main reading experience stays immersive
- Supporting information stays light
- Chosen support pattern: light side rail + supplemental content at the end

This page should support imported WeChat article content without making it feel dumped or raw.

---

## 8. Media

### 8.1 Media page role

This page is a curated media showcase, not a public asset library.

### 8.2 Page structure

1. Opening collage
   - chosen format: multimedia collage opening
2. Main content body
   - chosen format: mixed editorial layout + light filtering
3. Filtering
   - chosen format: top tab switching
   - examples: video, image, live scenes

The page should preserve artistic curation while remaining usable.

---

## 9. Contact

### 9.1 Page role

This page is a hybrid conversion page.

It should support conversion strongly, but not abandon portal tone.

### 9.2 Page structure

1. Split opening
   - Left: cooperation explanation, scenario fit, collaboration attitude
   - Right: contact shortcuts or trust/support info
2. Grouped form area
   - grouped rather than one giant block
   - should feel organized and intentional

---

## 10. Admin Architecture

### 10.1 Admin direction

The admin is a portal-mapped operations console.

It should not be structured as a generic schema-first CMS.

### 10.2 Top-level admin structure

- Overview
- Portal Website
- Content Operations
- Lead Management
- System Settings

### 10.3 Left navigation groups

#### Overview

- Dashboard

#### Portal Website

- Home
- About Fengyun
- Yingge Culture
- Contact

#### Content Operations

- News
- Media

#### Lead Management

- Cooperation Leads

#### System Settings

- Navigation and footer
- Contact and social
- Basic SEO

### 10.4 Why this structure

- Outer structure matches the portal
- Inner editing can still use structured content fields
- News and Media remain operational content systems instead of pretending to be single static pages

---

## 11. Admin Dashboard

### 11.1 Dashboard role

The dashboard should answer:

- what needs attention today

before it answers:

- how the site is performing

### 11.2 Dashboard structure

#### Top area

- chosen format: mixed
- Left: today’s priority items
- Right: quick actions

#### Middle area

- chosen format: dual-panel
- Left: content operations panel
- Right: lead follow-up panel

#### Lower area

- chosen format: light hybrid
- Mostly recent updates
- Plus a small amount of site observation

---

## 12. Portal Page Editing Pattern In Admin

### 12.1 Shared editing pattern

Portal Website pages should share a unified editing experience.

Chosen pattern:

- vertical section workbench

Each page editor should feel like arranging the actual front-end page.

### 12.2 Shared page editor structure

1. Page header bar
   - page title
   - publish state
   - preview
   - save
   - SEO entry
   - return/back
2. Main body
   - front-end sections arranged top to bottom in real order
3. Section cards
   - default behavior:
     - first section expanded
     - all others collapsed
   - card header:
     - section name
     - section purpose description
   - card body:
     - hybrid editing format
     - top portion resembles the front-end section structure
     - lower portion contains editable fields

### 12.3 Page-specific guidance prompts

Some portal pages should show a page-goal hint in the page header.

#### About Fengyun editor hint

This page is for identification, origin, and expression, not direct conversion.

#### Yingge Culture editor hint

This page should first create feeling, then understanding, then contemporary relevance.

---

## 13. Home Editor In Admin

### 13.1 Editing model

Chosen structure:

- vertical section workbench

### 13.2 Home editor section order

- Hero
- Live proof
- Team story
- Yingge Culture intro
- Curated content
- Closing CTA

### 13.3 Editing behavior

- First section expanded
- All others collapsed
- Each section card explains its role in the front-end narrative

---

## 14. About Fengyun Editor In Admin

### 14.1 Editing model

- same vertical section workbench as Home

### 14.2 Section order

- Team imagery + brand intro
- Origin
- Expression
- Team proof / scene proof dual column
- Dual exit closing

### 14.3 Header guidance

- include page-goal guidance explaining that this is a brand-identification page

---

## 15. Yingge Culture Editor In Admin

### 15.1 Editing model

- same vertical section workbench as Home and About

### 15.2 Section order

- Visual opening
- Source of force
- What Yingge is
- Contemporary meaning
- Fengyun interpretation and presentation
- Dual exit closing

### 15.3 Header guidance

- include page-goal guidance explaining the emotional-first then interpretive role of the page

---

## 16. News Workspace In Admin

### 16.1 Workspace type

Chosen direction: hybrid content operations workspace

### 16.2 Top actions

- Import WeChat article
- Create original article

Both actions should be visible. Primary visual emphasis should go to WeChat import.

### 16.3 Main content view

- chosen format: standard table

The table should prioritize efficiency for:

- title
- state
- source
- cover
- publish time

### 16.4 Editorial controls

The workspace should also expose featured-placement editing for:

- homepage curated content
- news page one-main-two-secondary feature area

### 16.5 WeChat single-article import flow

Chosen interaction:

- drawer-based import flow

Flow:

1. Open import drawer
2. Paste single WeChat article URL
3. Parse content
4. Show preview
5. Confirm import as article draft

Preview structure:

- upper area: content preview
  - title
  - cover
  - summary
  - body preview
  - publish time
  - source
- lower area: import settings
  - category
  - status
  - featured choice
  - whether to jump into edit

Success state:

- give two actions
  - return to article table
  - continue editing article

### 16.6 Scope note

The agreed scope is single-article import.

This does not include bulk historical account crawling.

---

## 17. Media Workspace In Admin

### 17.1 Workspace type

Chosen direction: hybrid workspace

- lower layer: media library
- upper layer: front-end presentation orchestration

### 17.2 Top area

Chosen format:

- dual-zone top area
- left: upload entry
- right: front-end presentation orchestration entry

### 17.3 Media library view

Chosen format:

- switchable views
- default: thumbnail grid
- alternate: table

### 17.4 Front-end orchestration

Chosen pattern:

- quick top-level configuration
- plus access into a dedicated deeper arrangement page

This should support the Media page opening collage and featured placements without turning the whole workspace into a page builder.

---

## 18. Lead Workspace In Admin

### 18.1 Workspace type

Chosen direction: lightweight operations workspace, not a full CRM

### 18.2 Main view

- chosen format: dual view
- default: table
- alternate: card view

### 18.3 Filters

Chosen filter model:

- primary filter: status
- secondary filters:
  - source page
  - cooperation type

### 18.4 Lead detail handling

Chosen interaction:

- drawer detail panel

This supports fast list-based processing without leaving the main workspace.

---

## 19. System Settings

System Settings should remain intentionally light.

Chosen split:

- Navigation and footer
- Contact and social
- Basic SEO

No heavier configuration-center pattern is needed at this stage.

---

## 20. Confirmed Non-Goals

- No portal color redesign in this phase
- No generic page-builder CMS interaction model
- No mega-menu navigation
- No heavy CRM-style lead management system
- No bulk WeChat historical article crawling in the first import version
- No encyclopedia-style Yingge Culture page

---

## 21. Follow-Up Design Scope

This spec locks the structural UI direction.

Still expected in later design/planning work:

- component-level interaction details
- responsive layout behavior
- exact editor field grouping per section
- article detail typography system
- media detail viewer behavior
- empty, loading, and error states
- implementation sequencing

