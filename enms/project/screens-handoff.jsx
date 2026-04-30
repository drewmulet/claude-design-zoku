/* global React */
// Handoff doc page
function HandoffScreen() {
  const Sec = ({ n, t, children }) => (
    <section style={{ padding: '20px 0', borderTop: '1px solid var(--border-soft)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 12 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>{n}</span>
        <h2 className="ems-h2" style={{ margin: 0 }}>{t}</h2>
      </div>
      <div style={{ fontSize: 13.5, color: 'var(--fg-secondary)', lineHeight: 1.65 }}>{children}</div>
    </section>
  );
  const Code = ({ children }) => <pre style={{ background: 'var(--surface-2)', border: '1px solid var(--border-soft)', borderRadius: 10, padding: 14, fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--fg-primary)', overflow: 'auto', whiteSpace: 'pre' }}>{children}</pre>;
  const Inline = ({ children }) => <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12, padding: '1px 6px', background: 'var(--surface-muted)', border: '1px solid var(--border-soft)', borderRadius: 5 }}>{children}</code>;
  const List = ({ items }) => <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>{items.map((it,i) => <li key={i} style={{ marginBottom: 4 }}>{it}</li>)}</ul>;

  return (
    <div className="ems" style={{ width: 880, padding: '40px 48px', background: 'var(--surface-1)', minHeight: 1400 }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, letterSpacing: 0.08, textTransform: 'uppercase' }}>Stage 2</div>
        <div className="ems-h1" style={{ fontSize: 30, marginTop: 4 }}>Claude Code implementation handoff</div>
        <div style={{ fontSize: 14, color: 'var(--fg-secondary)', marginTop: 8 }}>
          Drop this file (plus the rest of this design package) into Claude Code. Implement design through CSS, Tailwind, and component styling — do not touch business logic, Supabase queries, or routes.
        </div>
      </div>

      <Sec n="01" t="Files likely to change">
        <List items={[
          <><Inline>src/index.css</Inline> — replace the <Inline>:root</Inline> and <Inline>.dark</Inline> token blocks with the new palette (see §02).</>,
          <><Inline>tailwind.config.ts</Inline> — extend with energy color slots, radii (<Inline>card / panel / pill</Inline>), and shadows.</>,
          <><Inline>src/components/AppShell.tsx</Inline> — restyle header, mobile nav drawer, status pill grouping.</>,
          <>All <Inline>src/components/ui/*</Inline> — bump default radii, button heights, focus ring, input padding to match tokens.</>,
          <>All <Inline>src/pages/**</Inline> — apply card / panel / chip patterns; no logic changes.</>,
          <>New: <Inline>src/components/PageHeader.tsx</Inline>, <Inline>src/components/EnergyChip.tsx</Inline>, <Inline>src/components/StatusPill.tsx</Inline>, <Inline>src/components/EmptyState.tsx</Inline>.</>,
        ]}/>
      </Sec>

      <Sec n="02" t="Tokens — copy into src/index.css">
        <Code>{`:root {
  --background: 220 14% 98%;        /* app bg */
  --card: 0 0% 100%;                /* surface-1 */
  --muted: 220 14% 96%;             /* surface-muted */
  --border: 220 13% 92%;
  --foreground: 222 30% 8%;         /* fg-primary */
  --muted-foreground: 220 10% 38%;  /* fg-secondary */

  --primary: 158 64% 40%;           /* emerald accent */
  --primary-foreground: 210 40% 98%;

  --radius: 0.75rem;                /* card; raise from 0.5 */
  --radius-pill: 999px;
  --radius-modal: 1.375rem;

  --chart-electricity: 220 100% 60%;
  --chart-gas:         32 95% 50%;
  --chart-water:       190 92% 42%;
  --chart-heating:     350 78% 50%;
  --chart-cooling:     262 85% 56%;
  --chart-hotwater:    330 80% 56%;
  --chart-heating-total: 32 80% 36%;
}`}</Code>
        <div style={{ marginTop: 8 }}>Mirror in <Inline>.dark</Inline>; soft variants are shipped as <Inline>--*-soft</Inline> in the prototype's <Inline>tokens.css</Inline>.</div>
      </Sec>

      <Sec n="03" t="Shared components / patterns to create">
        <List items={[
          <><Inline>{'<PageHeader title sub right=/>'}</Inline> — used on every property page; standardises the title row.</>,
          <><Inline>{'<EnergyChip kind active count />'}</Inline> — dot+icon+label, soft fill when active.</>,
          <><Inline>{'<StatusPill kind="complete|pending|overdue|missing" />'}</Inline> — replaces the inline statusConfig in AppShell.</>,
          <><Inline>{'<KPICard kind value unit delta />'}</Inline> — used in Dashboard 4-up grid.</>,
          <><Inline>{'<DataTable>'}</Inline> wrapper that renders desktop tables and a stacked-row variant under <Inline>md:</Inline>.</>,
          <><Inline>{'<MeterAccordion>'}</Inline> with two layers (raw/derived) toggled by a segmented control.</>,
          <><Inline>{'<EmptyState icon title hint cta>'}</Inline> for empty filters and zero-meter properties.</>,
        ]}/>
      </Sec>

      <Sec n="04" t="Page-by-page steps">
        <List items={[
          <><b>Login / Reset</b> — split layout on <Inline>md+</Inline>, single card on mobile; preserve form fields and Supabase auth calls.</>,
          <><b>Properties</b> — replace the existing list with the new card grid (<Inline>grid-cols-1 md:grid-cols-2 xl:grid-cols-3</Inline>). Keep all CRUD modals; only restyle.</>,
          <><b>Dashboard</b> — wrap KPIs in 4-up grid (2-up on mobile); subtabs become underline tabs; leave Recharts data in place — only restyle the chart shell, axis colors, and tooltip.</>,
          <><b>Meters</b> — accordion + segmented Raw/Derived control. Raw layer is editable, derived layer is view-only and labelled as such.</>,
          <><b>Usage</b> — energy group cards with month-grid inputs; sticky save bar with dirty pill.</>,
          <><b>Operational</b> — preserve <Inline>window.__operationalDirtyGuard</Inline>; redesign only inputs and table.</>,
          <><b>Comparison</b> — filter rail wraps on mobile; charts stack; studio mode controls collapse into a sheet.</>,
          <><b>Experimental</b> — feature cards with eligibility warnings; keep CONFIRM-typed disable.</>,
          <><b>Admin</b> — role description cards + restyled users table; preserve last-admin / cannot-delete-self protections.</>,
        ]}/>
      </Sec>

      <Sec n="05" t="Mobile implementation notes">
        <List items={[
          <>Header tabs collapse into a horizontal scroll (<Inline>overflow-x-auto snap-x</Inline>) under <Inline>md</Inline>.</>,
          <>Avatar + email collapses to icon only; status pills hide under <Inline>sm</Inline>.</>,
          <>All dialogs use <Inline>max-h-[90dvh] overflow-y-auto</Inline> with sticky footer actions.</>,
          <>Tables: stick with horizontal scroll on Meters detail; convert Properties / Users to stacked rows under <Inline>md</Inline>.</>,
          <>Ensure 44px tap targets on every chip, icon button, and accordion header.</>,
          <>Filter chip rows use <Inline>flex flex-wrap gap-2</Inline> — never <Inline>truncate</Inline>.</>,
        ]}/>
      </Sec>

      <Sec n="06" t="Do-not-change">
        <List items={[
          'Routes, route guards, and AuthContext.',
          'Supabase table names, queries, RLS policies.',
          <>Operational dirty guard hook on <Inline>window.__operationalDirtyGuard</Inline>.</>,
          'Calculation engines, chart data transformations, recalc flow.',
          'Raw vs derived data separation — visualise it, never merge it.',
          'Role enforcement (admin / edit / view) — only restyle the resulting UI.',
          'Upload + recalculate + export + anomaly flows.',
        ]}/>
      </Sec>

      <Sec n="07" t="Build / test checklist">
        <List items={[
          <><Inline>npm run build</Inline> passes with no new warnings.</>,
          <>All routes load at 320 / 768 / 1440 with no horizontal overflow.</>,
          'Theme toggle still works; dark tokens applied globally.',
          'All modals scroll internally; sticky footers remain visible.',
          'Anomaly + missing data + month completion pills render in their respective states.',
          'Viewer role still produces a polished, complete UI (no broken layouts when actions are hidden).',
          'Recharts colors pull from the new --chart-* tokens.',
        ]}/>
      </Sec>

      <div style={{ marginTop: 32, padding: 16, background: 'var(--accent-soft)', color: 'var(--accent-soft-fg)', borderRadius: 12, fontSize: 13, lineHeight: 1.6 }}>
        <b>One-line prompt for Claude Code:</b> "Implement the EnMS redesign in this design package. Replace tokens in <Inline>src/index.css</Inline> and <Inline>tailwind.config.ts</Inline>. Restyle <Inline>AppShell</Inline>, all pages, and <Inline>components/ui/*</Inline> per the prototype. Preserve all routes, Supabase calls, role checks, calculations, and the operational dirty guard. Run <Inline>npm run build</Inline> and report changed files."
      </div>
    </div>
  );
}
window.HandoffScreen = HandoffScreen;
