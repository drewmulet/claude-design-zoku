/* global React, Ic, ENERGY, StatusPill, EnergyDot, EnergyChip, Flag, Sparkline, BarSeries, LineChart, StackedBars, Avatar, Toggle */
const { useState } = React;

// ============================================================
// Shared header (desktop)
// ============================================================
function AppHeader({ propertyName = 'Zoku Amsterdam', tab = 'Dashboard', mobile = false }) {
  const tabs = ['Dashboard', 'Meters', 'Operational', 'Comparison', 'Experimental'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 5, background: 'var(--surface-glass)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-soft)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: mobile ? '0 16px' : '0 24px', height: 56 }}>
        {mobile && <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.Menu style={{ width: 18, height: 18 }}/></button>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="assets/zoku_logo.png" alt="Zoku" style={{ height: 18, width: 'auto', display: 'block', filter: 'var(--zoku-logo-filter, invert(1))' }}/>
          {!mobile && <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--fg-tertiary)', borderLeft: '1px solid var(--border-soft)', paddingLeft: 10, letterSpacing: 0.04, textTransform: 'uppercase' }}>EnMS</span>}
        </div>
        {propertyName && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, minWidth: 0 }}>
            <span style={{ color: 'var(--fg-tertiary)' }}>/</span>
            <Flag code="NL" size={14}/>
            <span style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{propertyName}</span>
            <Ic.ChevD style={{ width: 14, height: 14, color: 'var(--fg-tertiary)' }}/>
          </div>
        )}

        {!mobile && (
          <nav style={{ display: 'flex', gap: 2, marginLeft: 12 }}>
            {tabs.map(t => (
              <button key={t} className="ems-btn ems-btn--sm" style={{
                background: t === tab ? 'var(--surface-muted)' : 'transparent',
                color: t === tab ? 'var(--fg-primary)' : 'var(--fg-secondary)',
                fontWeight: t === tab ? 600 : 500,
                height: 32, padding: '0 12px',
              }}>{t}</button>
            ))}
          </nav>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          {!mobile && <StatusPill kind="complete" label="Apr complete"/>}
          {!mobile && (
            <span className="ems-pill" style={{ background: 'transparent', color: 'var(--fg-tertiary)', borderColor: 'var(--border-soft)' }}>
              <Ic.Cloud style={{ width: 12, height: 12 }}/> Synced
            </span>
          )}
          <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm" style={{ position: 'relative' }}>
            <Ic.Bell style={{ width: 16, height: 16 }}/>
            <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: '50%', background: 'var(--status-danger)', border: '2px solid var(--surface-1)' }}/>
          </button>
          <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.Moon style={{ width: 16, height: 16 }}/></button>
          {!mobile && (
            <button className="ems-btn ems-btn--ghost ems-btn--sm" style={{ gap: 8 }}>
              <Avatar name="MS" size={22}/>
              <span>maria</span>
              <Ic.ChevD style={{ width: 12, height: 12 }}/>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

// ============================================================
// 1. Tokens / Design System reference
// ============================================================
function TokensScreen() {
  const swatch = (label, val, fg = 'var(--fg-primary)') => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 44, height: 44, borderRadius: 10, background: val, border: '1px solid var(--border-soft)' }}/>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: fg }}>{label}</div>
        <div style={{ fontSize: 11, color: 'var(--fg-tertiary)', fontFamily: 'var(--font-mono)' }}>{val.replace('var(--','').replace(')','')}</div>
      </div>
    </div>
  );

  const Section = ({ title, sub, children }) => (
    <div className="ems-card" style={{ padding: 24 }}>
      <div style={{ marginBottom: 18 }}>
        <div className="ems-h2">{title}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>{sub}</div>}
      </div>
      {children}
    </div>
  );

  return (
    <div className="ems" style={{ width: 1200, padding: 32, display: 'grid', gap: 16 }}>
      <div>
        <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, letterSpacing: 0.08, textTransform: 'uppercase' }}>Design system</div>
        <div className="ems-h1" style={{ marginTop: 4, fontSize: 30 }}>Tokens & primitives</div>
        <div style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 6, maxWidth: 640 }}>
          A calm, rounded SaaS direction tuned for energy data. Tokens are CSS variables — Claude Code maps them 1:1 to the existing <code>--background / --primary / --chart-*</code> shadcn slots.
        </div>
      </div>

      {/* Surfaces */}
      <Section title="Surfaces & foreground" sub="Light mode shown. Dark counterparts swap in from the same variable names.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {swatch('App background', 'var(--app-bg)')}
          {swatch('Surface 1', 'var(--surface-1)')}
          {swatch('Surface muted', 'var(--surface-muted)')}
          {swatch('Border soft', 'var(--border-soft)')}
        </div>
        <div style={{ height: 1, background: 'var(--border-soft)', margin: '20px 0' }}/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[['Primary', 'var(--fg-primary)'], ['Secondary', 'var(--fg-secondary)'], ['Tertiary', 'var(--fg-tertiary)'], ['Disabled', 'var(--fg-disabled)']].map(([l,v]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: v }}/>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: v }}>{l}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-tertiary)', fontFamily: 'var(--font-mono)' }}>{v.replace('var(--','--').replace(')','')}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Accent + status */}
      <Section title="Accent & status">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          {[
            ['Accent (primary)', 'var(--accent)'],
            ['Success', 'var(--status-success)'],
            ['Warning', 'var(--status-warning)'],
            ['Danger', 'var(--status-danger)'],
            ['Info', 'var(--status-info)'],
          ].map(([l,v]) => swatch(l, v))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
          <StatusPill kind="complete"/>
          <StatusPill kind="pending"/>
          <StatusPill kind="overdue"/>
          <StatusPill kind="missing"/>
          <StatusPill kind="active"/>
          <StatusPill kind="inactive"/>
        </div>
      </Section>

      {/* Energy palette */}
      <Section title="Energy palette" sub="7 cohesive hues — each ≥ 4.5 : 1 against surface in both modes. Used in chips, legends, chart strokes, badges.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
          {Object.entries(ENERGY).map(([k, e]) => {
            const Icon = e.icon;
            return (
              <div key={k} style={{ background: 'var(--surface-2)', borderRadius: 12, padding: 14, border: '1px solid var(--border-soft)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: e.soft, color: e.color, display: 'grid', placeItems: 'center' }}>
                    <Icon style={{ width: 16, height: 16 }}/>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{e.label}</div>
                <div style={{ fontSize: 10.5, color: 'var(--fg-tertiary)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{e.color.replace('var(--','--').replace(')','')}</div>
                <div style={{ height: 6, borderRadius: 3, background: e.color, marginTop: 10 }}/>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
          {Object.keys(ENERGY).slice(0,4).map(k => <EnergyChip key={k} kind={k} active={k === 'electricity'} count={k==='electricity' ? 6 : 2}/>)}
        </div>
      </Section>

      {/* Type */}
      <Section title="Typography" sub="Inter, weighted with tabular numerics for energy data.">
        <div style={{ display: 'grid', gap: 14 }}>
          <div><div style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.025em' }}>Headline 30/600</div><Meta>Page titles, billboard KPIs</Meta></div>
          <div><div className="ems-h1">Heading 22/600</div><Meta>Section titles</Meta></div>
          <div><div className="ems-h2">Subhead 17/600</div><Meta>Card titles</Meta></div>
          <div><div className="ems-h3">Label 14/600</div><Meta>Sub-cards, table headers</Meta></div>
          <div><div style={{ fontSize: 13 }}>Body 13 — default body, table cells, form fields</div></div>
          <div><div style={{ fontSize: 12, color: 'var(--fg-secondary)' }}>Caption 12/secondary — helper text, captions</div></div>
          <div><div className="ems-num" style={{ fontSize: 36, fontWeight: 600 }}>1,248,392 <span style={{ fontSize: 14, color: 'var(--fg-tertiary)', fontWeight: 500 }}>kWh</span></div><Meta>KPI numerics — tabular, tight tracking</Meta></div>
        </div>
      </Section>

      {/* Radii + shadows */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Section title="Radius scale">
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
            {[['pill','999px',24],['button','12px',56],['card','16px',72],['panel','20px',88],['modal','22px',104]].map(([n,v,s]) => (
              <div key={n} style={{ textAlign: 'center' }}>
                <div style={{ width: s, height: s, borderRadius: v, background: 'var(--surface-muted)', border: '1px solid var(--border-soft)' }}/>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 8 }}>{n}</div>
                <div style={{ fontSize: 10, color: 'var(--fg-tertiary)', fontFamily: 'var(--font-mono)' }}>{v}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Shadows">
          <div style={{ display: 'flex', gap: 16 }}>
            {[['card','var(--shadow-card)'],['pop','var(--shadow-pop)'],['modal','var(--shadow-modal)']].map(([n,v]) => (
              <div key={n} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ height: 64, background: 'var(--surface-1)', borderRadius: 14, boxShadow: v, border: '1px solid var(--border-soft)' }}/>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 8 }}>{n}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Components row */}
      <Section title="Core controls">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="ems-btn ems-btn--accent">Primary action</button>
          <button className="ems-btn ems-btn--primary">Confirm</button>
          <button className="ems-btn ems-btn--outline"><Ic.Plus style={{ width: 14, height: 14 }}/>Add reading</button>
          <button className="ems-btn ems-btn--ghost">Cancel</button>
          <button className="ems-btn ems-btn--danger"><Ic.Trash style={{ width: 14, height: 14 }}/>Delete</button>
          <input className="ems-input" placeholder="Search properties…" style={{ width: 220 }}/>
          <Toggle on={true}/>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          <span className="ems-chip" data-active="true">All</span>
          <span className="ems-chip">2025</span>
          <span className="ems-chip">2024</span>
          <span className="ems-chip">2023</span>
        </div>
      </Section>
    </div>
  );
}
function Meta({ children }) { return <div style={{ fontSize: 11, color: 'var(--fg-tertiary)', marginTop: 2 }}>{children}</div>; }

window.TokensScreen = TokensScreen;
window.AppHeader = AppHeader;
window.Meta = Meta;
