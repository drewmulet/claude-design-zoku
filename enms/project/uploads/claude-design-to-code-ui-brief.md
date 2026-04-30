# Claude Design Brief → Claude Code Handoff  
## Repo-Aware UI Redesign System for the Energy Management App

Use this Markdown file with **Claude Design**, not Claude Code.

The goal is for Claude Design to create a complete, modern, mobile-friendly UI design system and page-by-page redesign plan that can later be handed to **Claude Code** for implementation in the actual repo.

Claude Design should not assume it is editing code directly. It should produce a clear design output that becomes the source of truth for Claude Code.

---

## 1. What this brief is for

This brief has two stages:

```txt
Stage 1 — Claude Design
Create the visual direction, design system, responsive layouts, component specs, and page-by-page UI plan.

Stage 2 — Claude Code
Use Claude Design's output plus the repo map in this file to implement the redesign without breaking functionality.
```

Claude Design should focus on:

```txt
visual direction
layout
responsive behavior
component styling
page hierarchy
modal design
mobile layouts
interaction states
handoff-ready implementation notes
```

Claude Design should **not** change product logic, calculations, Supabase behavior, permissions, routes, or app structure.

---

## 2. Product context

This app is an internal Energy Management System for properties.

It includes:

```txt
login
password reset
property launcher
property dashboards
meter readings
Excel/CSV upload flows
manual monthly usage entry
operational data
cross-property comparison
experimental feature settings
admin user management
notifications
month completion tracking
profile settings
charts
tables
modals
dark mode
light mode
mobile/tablet/desktop layouts
```

The redesign must feel like a polished modern SaaS product.

Design inspiration:

```txt
Lovable-style sleekness
rounded layout
soft panels
clean spacing
premium but calm
smooth visual hierarchy
modern dashboard feel
```

Do not copy Lovable exactly. Use it as inspiration for polish, roundness, softness, and modern SaaS feel.

---

## 3. Output expected from Claude Design

Claude Design should produce a complete design package with these sections:

```txt
1. Design direction summary
2. Design principles
3. Design tokens
4. Responsive rules
5. Global layout system
6. Navigation/header design
7. Page-by-page redesign specs
8. Modal/sheet/dialog design specs
9. Table and form design specs
10. Chart container and dashboard design specs
11. Mobile-specific layouts
12. Dark mode and light mode guidance
13. Component state specs
14. Accessibility notes
15. Claude Code implementation handoff
```

The output should be practical enough that Claude Code can implement it with Tailwind, shadcn/Radix UI, and the existing React components.

Do **not** produce vague moodboard text only.

Claude Design should give implementation-friendly details such as:

```txt
spacing scale
border radius scale
card style
button style
tab style
filter chip style
modal dimensions
mobile breakpoint behavior
table behavior on mobile
chart card behavior
empty state pattern
status badge pattern
destructive confirmation pattern
```

---

## 4. Output format Claude Design should use

Claude Design should output:

```txt
# UI Redesign System

## 1. Design Direction
...

## 2. Tokens
...

## 3. Responsive Layout Rules
...

## 4. Global Components
...

## 5. Page Specs
...

## 6. Modal and Panel Specs
...

## 7. Mobile Specs
...

## 8. Claude Code Handoff
...
```

For each page, use this structure:

```txt
### Page Name

Purpose:
...

Current repo file:
...

Must preserve:
- ...

Desktop layout:
- ...

Tablet layout:
- ...

Mobile layout:
- ...

Key components:
- ...

States:
- loading
- empty
- error
- read-only
- edit
- destructive confirmation where relevant

Implementation notes for Claude Code:
- ...
```

For each shared component or pattern, use:

```txt
### Component / Pattern Name

Used in:
...

Design:
...

States:
...

Responsive behavior:
...

Implementation notes:
...
```

---

## 5. Current repo stack

The app uses:

```txt
Vite
React
TypeScript
Tailwind CSS
shadcn/Radix UI
lucide-react
Recharts
Supabase
XLSX imports
```

Claude Design should create a design that can be implemented with this stack.

Avoid recommending heavy new UI frameworks.

Prefer:

```txt
Tailwind classes
CSS variables
shadcn/Radix primitives
existing component structure
small reusable layout wrappers
```

---

## 6. Current route map

Defined in:

```txt
src/App.tsx
```

Routes:

| Route | Component | Purpose |
|---|---|---|
| `/login` | `Login` | Login and forgot-password flow |
| `/reset-password` | `ResetPassword` | Password reset |
| `/properties` | `Properties` | Property launcher |
| `/properties/:propertyId/dashboard` | `Dashboard` | Main dashboard |
| `/properties/:propertyId/meters` | `Meters` or `Usage` | Meter workflow or manual monthly usage workflow |
| `/properties/:propertyId/operational` | `Operational` | GFA, rooms, room nights |
| `/properties/:propertyId/comparison` | `Comparison` | Cross-property comparison |
| `/properties/:propertyId/experimental` | `Experimental` | Experimental features |
| `/admin/users` | `UserManagement` | Admin user management |

Claude Design must design all routes.

Claude Code later must preserve all routes.

---

## 7. Repo map for Claude Design and Claude Code

Claude Design does not need to read the repo directly, but the design must account for these files.

Claude Code should inspect these before implementation:

```txt
src/App.tsx
src/components/AppShell.tsx
src/contexts/AuthContext.tsx
src/contexts/ThemeContext.tsx
src/integrations/supabase/client.ts

src/pages/Login.tsx
src/pages/ResetPassword.tsx
src/pages/Properties.tsx
src/pages/property/Dashboard.tsx
src/pages/property/Meters.tsx
src/pages/property/Usage.tsx
src/pages/property/Operational.tsx
src/pages/property/Comparison.tsx
src/pages/property/Experimental.tsx
src/pages/admin/UserManagement.tsx

src/components/ProfileSettingsModal.tsx
src/components/NotificationPanel.tsx
src/components/MonthCompletionModal.tsx
src/components/DrillDownModal.tsx
src/components/YearBreakdownModal.tsx
src/components/ChartYAxisControl.tsx
src/components/PropertyTypeSelector.tsx
src/components/CountryFlag.tsx

src/components/ui/*
src/index.css
src/App.css
tailwind.config.ts
```

---

## 8. Non-negotiable preservation rules

The redesign must preserve:

```txt
all routes
all pages
all modals
all sheets
all popovers
all tables
all charts
all filters
all exports
all upload flows
all confirmation flows
all role states
all Supabase-backed workflows
all calculation outputs
all mobile access to actions
```

The redesign must not change:

```txt
auth/session logic
role logic
Supabase table names
Supabase query logic
calculation engines
chart data transformations
upload/recalculate logic
raw vs derived data separation
Operational dirty guard
existing user workflows
```

---

## 9. Auth and roles

Current role model:

```txt
admin
edit
view
```

Role behavior:

| Role | UI behavior |
|---|---|
| Admin | Full access: users, properties, meters, groups, settings, destructive actions |
| Editor | Can add/upload/edit readings where currently allowed |
| Viewer | Read-only access |

Design requirements:

```txt
Every interactive control must have clear enabled/disabled/read-only styling.
Admin-only actions should feel available but not visually chaotic.
Destructive admin actions need strong confirmation patterns.
Viewer mode should still look polished, not broken or empty.
```

---

## 10. Visual design direction

Claude Design should create a system that feels:

```txt
modern
rounded
soft
clean
premium
calm
mobile-friendly
data-readable
internal SaaS
```

Use:

```txt
rounded cards
rounded dialogs
rounded filter chips
soft shadows
subtle borders
clean gradients
controlled glass/blur surfaces
well-spaced page sections
modern typography hierarchy
clear icon usage
consistent status badges
energy-colour consistency
```

Avoid:

```txt
busy dashboards
tiny unreadable controls
desktop-only tables
hidden mobile actions
flashy colours
overly playful design
vague decorative elements
```

---

## 11. Mobile-first design requirement

Claude Design must create mobile, tablet, and desktop layouts.

Target widths:

```txt
mobile: 320px–767px
tablet: 768px–1023px
desktop: 1024px+
wide desktop: 1440px+
```

Mobile requirements:

```txt
no horizontal page overflow
no clipped dialogs
no hidden primary actions
no inaccessible tabs
no controls pushed off-screen
no chart overflow
no fixed-width pages
all buttons tappable
all filters wrap or scroll intentionally
large dialogs scroll internally
tables use horizontal scroll or stacked mobile rows
forms stack vertically
footer actions wrap or stack
charts stack vertically
```

Touch target:

```txt
Important controls should be at least about 44px tall or have equivalent touch padding.
```

Claude Design must specify mobile behavior for every major page.

---

## 12. Design token recommendations

Claude Design should define tokens for Claude Code to implement.

Include recommendations for:

```txt
background colours
surface colours
muted surfaces
border colours
card shadows
card radius
button radius
input radius
modal radius
spacing scale
page gutters
font scale
status colours
energy colours
focus rings
dark mode equivalents
```

Example token categories:

```txt
--app-bg
--surface-1
--surface-2
--surface-glass
--border-soft
--shadow-card
--shadow-modal
--radius-card
--radius-panel
--radius-pill
```

Claude Design can describe tokens; Claude Code can map them to Tailwind/CSS variables.

---

## 13. Energy colour system

Energy types:

```txt
Electricity
Gas
Water
District Heating
District Cooling
Hot Water
Heating (Total)
```

Design requirements:

```txt
Energy colours must remain consistent across dashboards, filters, cards, badges, legends, and charts.
Colours should be refined enough for a modern SaaS UI.
Use accessible contrast in light and dark mode.
```

Claude Design should provide a proposed energy colour palette.

Claude Code should later update all energy mappings consistently if colours change.

---

## 14. App shell design

Repo file:

```txt
src/components/AppShell.tsx
```

Design must include:

```txt
sticky header
logo
property context
property tabs
completion/missing data status pill
cloud sync indicator
notification bell
theme toggle
user dropdown
profile/settings access
admin user management access
sign out
```

Navigation tabs:

```txt
Dashboard
Meters or Usage depending on property type
Operational
Comparison
Experimental
```

Mobile design must specify:

```txt
how tabs work on mobile
whether tabs become horizontal scroll pills or a compact menu
how property name truncates
where notification/theme/user controls go
how status pill appears
```

Important implementation note for Claude Code:

```txt
Do not break the Operational dirty-navigation guard connected through window.__operationalDirtyGuard.
```

---

## 15. Login and reset design

Repo files:

```txt
src/pages/Login.tsx
src/pages/ResetPassword.tsx
```

Design must include:

```txt
login form
forgot password form
reset sent state
error alerts
success alerts
reset password form
theme toggle
logo placement
mobile auth layout
dark mode
```

Mobile:

```txt
single card
full-width inputs
comfortable spacing
no viewport overflow
```

---

## 16. Properties design

Repo file:

```txt
src/pages/Properties.tsx
```

Design must include:

```txt
property card grid
country flag
property title
address/map link
GFA
room count
meter count
energy type count
energy badges
active status
admin add property
edit property
delete property confirmation
property type selector
country search
colour picker
opening year
standard vs monthly_usage distinction
```

Mobile:

```txt
one-column property cards
wrapped metadata
actions reachable
dialogs scroll internally
country search fits screen
```

---

## 17. Dashboard design

Repo file:

```txt
src/pages/property/Dashboard.tsx
```

Design must include:

```txt
KPI cards
energy filters
year filters
Overview
Year-over-Year
Seasonality
KPI Detail
charts
chart helper text
Y-axis controls
drill-down modal trigger behavior
methodology modal
comparison mode toggle
adjusted gas toggle
empty state
```

Claude Design must not alter formulas. It should design containers and interactions only.

Mobile:

```txt
KPI cards in 1–2 columns
filters wrap or horizontally scroll
subview tabs remain accessible
charts stack
Y-axis controls fit
drill-down modal mobile-safe
```

---

## 18. Meters design

Repo file:

```txt
src/pages/property/Meters.tsx
```

Design must include:

```txt
meter accordions
raw readings layer
derived monthly estimates layer
upload readings
upload progress
upload issue list
recalculate
export dropdown
raw export picker
add/edit/delete reading
anomaly confirmation
bad-data flagging
add/edit/delete meter
clear all data
meter grouping tab
group creation
group deletion
member active toggle
member sign control
remove member
meter detail/chart modal
admin/editor/view states
```

Critical:

```txt
Raw readings and derived monthly estimates are separate concepts.
The design must make this separation clear.
```

Mobile:

```txt
stacked header controls
compact action menus where needed
accordion cards readable
tables scroll horizontally or become stacked rows
upload/anomaly dialogs fit mobile
group controls do not overflow
```

---

## 19. Monthly Usage design

Repo file:

```txt
src/pages/property/Usage.tsx
```

This page is rendered by `Meters.tsx` for `monthly_usage` properties.

Design must include:

```txt
energy group cards
add energy type dropdown
monthly consumption table
year selector
add year
remove year
save
annual/KPI update feedback
remove energy type confirmation
admin/editor/view states
```

Mobile:

```txt
energy cards stack
year chips wrap/scroll
monthly inputs remain tappable
save action remains easy to find
```

---

## 20. Operational design

Repo file:

```txt
src/pages/property/Operational.tsx
```

Design must include:

```txt
GFA edit
room count edit
room nights per year
add year modal
unsaved changes indicator
save confirmation
dirty navigation warning
admin-only editing
KPI recalculation feedback
```

Important implementation note for Claude Code:

```txt
Do not break browser unload guard or AppShell tab dirty guard.
```

Mobile:

```txt
cards stack
room-nights table scrolls or compresses
unsaved state stays visible
confirmation actions do not clip
```

---

## 21. Comparison design

Repo file:

```txt
src/pages/property/Comparison.tsx
```

Design must include:

```txt
property selector
energy selector
year selector
annual charts
per-m2 charts
per-room-night charts
studio mode
studio filters
metric selector
granularity selector
Y scale controls
chart type controls
CSV export
detail table
drill-down modal
year breakdown modal
Heating Total visual handling
property colour handling
energy stroke-pattern explanation if useful
```

Mobile:

```txt
filters stack or scroll
studio controls become stacked sections
charts stack
detail table scrolls horizontally or becomes compact
modals fit viewport
export stays accessible
```

---

## 22. Experimental design

Repo file:

```txt
src/pages/property/Experimental.tsx
```

Design must include:

```txt
Comparison Mode feature card
Adjusted Gas feature card
eligibility warnings
active/inactive states
admin-only toggle state
config dialogs
hot/cold water temperature fields
conversion preview
gas percentage field
disable confirmation requiring CONFIRM
```

Mobile:

```txt
feature cards stack
toggles reachable
dialogs scroll internally
formula preview wraps cleanly
```

---

## 23. Admin user management design

Repo file:

```txt
src/pages/admin/UserManagement.tsx
```

Design must include:

```txt
admin-only access state
role explanation cards
users table
add user modal
assign existing user mode
create new user mode
role selector
initial password field
edit role modal
remove role modal
last-admin protection
cannot-delete-self protection
```

Mobile:

```txt
role cards stack
user table scrolls or becomes compact rows
modals fit screen
actions stay tappable
```

---

## 24. Shared modal and panel design

Repo files:

```txt
src/components/ProfileSettingsModal.tsx
src/components/NotificationPanel.tsx
src/components/MonthCompletionModal.tsx
src/components/DrillDownModal.tsx
src/components/YearBreakdownModal.tsx
src/components/PropertyTypeSelector.tsx
```

Claude Design must create a consistent modal/panel language:

```txt
rounded surfaces
clear title/subtitle
section dividers
soft background
strong primary actions
clear secondary actions
distinct destructive actions
mobile-safe width
internal scroll for long content
dark mode polish
```

Specific requirements:

### ProfileSettingsModal

Design for:

```txt
display name
email read-only
theme selection
change password
error state
save feedback
```

### NotificationPanel

Design for:

```txt
sheet layout
open/resolved/all/history tabs
notification cards
severity styles
bulk clear
notification actions
history grouping
```

### MonthCompletionModal

Design for:

```txt
meter coverage
missing data mode
confirm checkbox
mark complete
go to usage page
```

### DrillDownModal / YearBreakdownModal

Design for:

```txt
analysis modal
tables
charts
summary cards
mobile scrolling
```

### PropertyTypeSelector

Design for:

```txt
standard property card
monthly usage property card
clear selection CTA
mobile stacked cards
```

---

## 25. Tables and forms design

Claude Design must define reusable table and form patterns.

Tables:

```txt
rounded table containers
soft borders
sticky-looking headers if appropriate
row hover states
numeric alignment
readable compact density
horizontal scroll on mobile
empty state rows
```

Forms:

```txt
rounded inputs
clear labels
helper text
error text
disabled state
mobile full-width fields
consistent dialog form spacing
```

---

## 26. Charts design

The app uses Recharts.

Claude Design should design:

```txt
chart card shell
chart title/subtitle
legend placement
filter placement
tooltip visual style
empty chart state
Y-axis control placement
mobile chart stacking
```

Do not ask Claude Code to replace Recharts.

Do not change chart data logic.

---

## 27. States to design

For every page and major component, include relevant states:

```txt
loading
empty
read-only
editing
saving
success
error
warning
destructive confirmation
disabled
active
hover
focus
selected
unselected
mobile collapsed
```

---

## 28. Accessibility notes

Claude Design should include:

```txt
clear focus states
accessible contrast
readable text sizes
keyboard-friendly controls
touch-friendly controls
clear destructive confirmations
icon + text where icons alone are ambiguous
```

---

## 29. Claude Code handoff output

Claude Design must include a final section titled:

```txt
## Claude Code Implementation Handoff
```

That section should contain:

```txt
1. Files likely to change
2. Global tokens/classes to add or modify
3. Shared components/patterns to create or update
4. Page-by-page implementation steps
5. Mobile implementation notes
6. Do-not-change constraints
7. Build/test checklist
```

Claude Design should write this handoff so it can be copied directly into Claude Code together with the design output.

---

## 30. Claude Code implementation rules

When the design is later handed to Claude Code, Claude Code must:

```txt
inspect repo files first
preserve all logic
preserve all routes
preserve all Supabase calls
preserve all role checks
preserve all calculations
implement design through CSS, Tailwind, layout, and component styling
run npm run build
report changed files
report any risks
```

Claude Code must not:

```txt
rewrite business logic
remove features
remove modals
rename routes
change tables
change calculations
break mobile layouts
hide current functionality
```

---

## 31. Design acceptance checklist

Claude Design output is complete only if it covers:

```txt
auth pages
app shell
mobile navigation
property launcher
dashboard
meters
monthly usage
operational data
comparison
experimental settings
admin user management
profile modal
notifications panel
month completion modal
drill-down modal
year breakdown modal
property type selector
tables
forms
charts
badges
filters
dark mode
light mode
mobile layouts
tablet layouts
desktop layouts
```

---

## 32. Implementation acceptance checklist for Claude Code

After implementation, all of this must still work:

```txt
login
forgot password
reset password
logout
protected routes
theme toggle
user dropdown
profile settings
notifications
month completion
missing data status
property list
add property
edit property
delete property
standard property flow
monthly usage property flow
dashboard KPI cards
dashboard filters
dashboard subviews
dashboard charts
dashboard drill-down
methodology modal
comparison mode toggle
adjusted gas toggle
meter upload
upload results/issues
manual reading add/edit/delete
anomaly confirmation
bad-data flagging
recalculate
CSV exports
clear data
meter CRUD
group CRUD
group membership controls
monthly usage input/save
monthly usage add/remove year
operational save
operational KPI recalculation
operational dirty guard
comparison property filters
comparison energy filters
comparison year filters
comparison charts
comparison studio
comparison CSV export
comparison drill-down
year breakdown modal
experimental toggles
experimental config dialogs
experimental disable confirmations
admin user listing
admin assign existing user
admin create user
admin edit role
admin remove role
last-admin protection
cannot delete self
admin/editor/view permission states
```

---

## 33. Mobile acceptance checklist

The implemented design must confirm:

```txt
no horizontal overflow at 320px
header does not overflow
mobile navigation remains usable
all dialogs fit within viewport
large dialogs scroll internally
tables do not break page width
filter bars wrap or scroll intentionally
chart cards fit mobile width
chart controls remain reachable
primary actions stay visible
destructive confirmations remain clear
forms are usable on touch screens
admin tables are usable on mobile
comparison studio is usable on mobile
meters page controls do not collapse badly
upload and anomaly dialogs fit mobile
```

---

## 34. Prompt Claude Design should follow

Use this as the direct instruction to Claude Design:

```txt
Create a complete UI redesign system for this Energy Management React app.

The design must be sleek, modern, rounded, mobile-friendly, and inspired by the polish of Lovable. It must cover every route, page, modal, panel, table, chart, filter, and permission state listed in this brief.

Do not produce implementation code. Produce a detailed design system and page-by-page design specification that can later be handed to Claude Code for implementation.

Your output must include a final Claude Code Implementation Handoff section with files likely to change, reusable patterns to create, page-by-page implementation steps, mobile notes, do-not-change constraints, and build/test checklist.

The design must preserve all existing features and workflows.
```
