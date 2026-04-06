# FY Admin Dashboard Command Center Design

## Background

The current admin dashboard is visually polished but behaves more like a module directory than a daily operating console. It emphasizes page entry and onboarding copy, but it does not help an operator quickly answer three practical questions:

1. What requires attention right now?
2. What changed recently?
3. Where should I go next?

For this project, the dashboard should become a command center instead of a landing page. The user has explicitly chosen this direction because detailed content editing can happen inside each dedicated workspace, while the dashboard should support daily operational judgment and task routing.

## Goal

Turn the admin dashboard into a command center that helps the operator:

- identify urgent work at a glance
- understand current site and content health
- jump into the most relevant workspace with one click
- monitor lightweight traffic and lead signals without opening separate modules

## Non-Goals

This iteration will not:

- rebuild the entire admin navigation
- introduce a heavy BI or reporting layer
- add backend aggregation endpoints unless current frontend data is clearly insufficient
- redesign non-dashboard workspaces such as articles, media, or page editing

## Current Constraints

- Dashboard data is currently bootstrapped from existing admin endpoints in one `Promise.all` call.
- The current dashboard already has counts for pages, leads, media, articles, milestones, and visits.
- Visit data is lightweight and currently limited to totals, unique sessions, top pages, and recent events.
- Styling already follows a dark gold-toned visual system that should be preserved.
- The dashboard lives inside `admin/src/App.tsx`, while the hero block is extracted into `DashboardHeader.tsx`.

## User Experience Direction

The command center should feel like a calm operations surface, not a generic analytics page. The visual tone should stay premium and dark, but the layout should shift from narrative copy to decision support.

The new reading order should be:

1. critical status
2. current priorities
3. quick actions
4. health and trend context
5. recent changes and supporting detail

This follows common dashboard guidance from Microsoft Power BI and Tableau: place the most important information in the upper-left region, lead with prominent cards for key values, and prefer simple, readable charts over decorative variety. Ant Design Charts guidance also supports choosing charts based on analytical purpose such as trend, comparison, and proportion instead of visual novelty.

## Proposed Information Architecture

### 1. Header Strip

Replace the current oversized hero emphasis with a shorter command header.

Contents:

- dashboard title
- one-sentence operational subtitle
- current operator identity
- refresh action
- logout action
- optional “last sync” text derived on refresh

The header should still carry the brand feel, but it must consume less vertical space so the first data row stays above the fold on laptop screens.

### 2. Primary KPI Row

The first row should contain four primary cards, each with a clear label, a prominent number, short helper text, and a tiny directional context.

Recommended cards:

- Pending leads: number of leads in `pending`
- Draft content: combined count of draft articles and draft milestones
- Recent traffic: total visits, using current available visit totals in this phase
- Translation backlog: count of pages, sections, articles, or milestones that likely still need English completion or review

Why these four:

- they represent real operator priorities
- they map to work that can be acted on immediately
- they balance operations, content, visibility, and localization

In this phase, only lightweight trend context is needed. If true time-series data is unavailable from the backend, cards should still show a concise status note instead of fake trend math.

### 3. Priority Panel

The next row should begin with a “Today’s focus” or “Current priorities” panel.

This panel should generate 4-6 actionable items from current dashboard data, for example:

- X pending leads need first contact
- Y draft articles are waiting to publish
- Z draft milestones are not visible on the site
- homepage or contact page still lacks English coverage
- a page has many sections and may require review

Each item should include:

- severity tone
- short explanation
- direct jump button to the target workspace

This is the center of the command-center behavior. The dashboard should tell the user what to do, not just what exists.

### 4. Quick Actions Panel

Place a quick action panel beside the priority panel.

It should contain the most common jumps:

- 首页编辑
- 动态中心
- 图片素材
- 合作线索
- 导航与页脚
- 联系与社媒

Each action should look like a compact command tile instead of a generic text button. Tiles should include a title and one-line description. This area replaces the current “快速上手” narrative cards with a more operational form.

### 5. Content Health Section

Below the priority area, add a content health section focused on current publishing status.

Recommended blocks:

- article status distribution
- milestone status distribution
- media type composition
- page publication or readiness summary

Recommended chart types:

- horizontal bar for status comparisons
- compact segmented meter or stacked bar for proportions
- simple count chips where charts would be overkill

This section should help answer: “Is the site content in a healthy state?”

### 6. Traffic and Conversion Section

This section should use currently available visit data and lead data to present lightweight operational signals.

Recommended blocks:

- top pages by visits
- recent visit events list
- lead status funnel or status bar summary

Important rule: keep this section operational, not analytical theater. If there is not enough backend data yet for a proper 7-day trend line, do not invent one. Show a compact top-pages comparison and a strong lead-status visualization instead.

### 7. Recent Activity Section

The bottom section should summarize recent changeable content.

Recommended cards:

- latest articles
- latest milestones
- latest uploaded media
- recently updated portal pages if derivable from existing payloads

Each list item should include:

- title or name
- current status
- key metadata
- direct jump to the relevant workspace

This section helps the user re-enter unfinished work without remembering where they left off.

## Visual Design Rules

### Keep

- current dark base palette
- gold accent language
- soft glass and deep panel surfaces
- rounded cards and premium texture

### Change

- reduce hero height noticeably
- use clearer vertical hierarchy between major sections
- increase contrast between primary KPI cards and secondary support cards
- reduce explanatory paragraphs in top-level panels
- rely more on labels, chips, bars, and miniature charts

### Avoid

- pie-chart-heavy layouts
- large decorative illustrations
- noisy multi-color charts
- stuffing too many equal-weight cards into the first screen

## Data Strategy

Phase-one implementation should reuse current dashboard payloads as much as possible.

Derived frontend metrics can be computed from existing data:

- pending leads
- draft or published counts
- featured article counts
- ready media counts
- translation backlog heuristics from `translation_status_en` and missing English fields

Potential gaps:

- true recent traffic trends over time
- recent updates sorted by `updated_at` for all content types

If these are needed for a clean command-center experience and cannot be derived reliably from existing data, a small follow-up API enhancement can be proposed. It should remain scoped to dashboard summary support rather than introducing a separate reporting system.

## Component Strategy

Keep the work localized to the dashboard area rather than refactoring the entire admin shell.

Recommended structure:

- `DashboardHeader.tsx`: shrink hero and support operational meta
- create one or more new dashboard-only components for command-center sections
- move dashboard-specific metric derivation into `admin/src/lib/dashboard.ts`
- keep `App.tsx` responsible for composition and workspace routing only

This preserves current patterns while avoiding further growth of the overview rendering block.

## Interaction Design

- every priority item links directly into a workspace
- every quick action tile links directly into a workspace
- charts and summaries should be glanceable first and clickable second
- empty states should still guide action, for example “还没有精选文章，去动态中心创建”
- refresh should re-run current dashboard bootstrap and update a visible sync hint

## Testing Strategy

The first implementation should focus on confidence at three levels:

1. unit tests for new dashboard derivation helpers
2. component rendering checks for priority generation and visual sections
3. build verification for the admin app

Where practical, helper logic should be extracted so that dashboard behavior can be tested without relying entirely on large React snapshots.

## Implementation Phasing

### Phase 1

Ship the new command-center layout using current data:

- shorter header
- primary KPI row
- priorities panel
- quick actions panel
- content health section
- traffic and lead summary section
- recent activity section

### Phase 2

Only if needed after review:

- add backend summary support for time-based trends
- enrich recent activity with true update timestamps
- add more advanced visual filters or cross-panel drilldown

## Success Criteria

The redesign is successful if:

- the first screen immediately tells the operator what needs attention
- the dashboard feels more useful than a static module directory
- common destinations are reachable in one click
- counts and visual summaries match current backend data
- the page still fits the project’s dark premium visual language

## Open Decisions Resolved For This Iteration

- The dashboard direction is fixed as command center, not content editor.
- Existing visual language should be evolved, not replaced.
- This iteration should prioritize actionable summaries over sophisticated analytics.
- We should prefer frontend-derived summaries first and only add backend changes if clearly necessary during implementation.
