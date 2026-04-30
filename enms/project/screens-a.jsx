/* global React, Ic, ENERGY, StatusPill, EnergyDot, EnergyChip, Flag, Sparkline, BarSeries, LineChart, StackedBars, Avatar, Toggle, AppHeader, Meta */
const { useState: useStateB } = React;

// ============================================================
// Properties launcher
// ============================================================
function PropertiesScreen({ mobile = false }) {
  const props = [
    { name: 'Zoku Amsterdam', country: 'NL', addr: 'Weesperstraat 105, Amsterdam', gfa: '4,820', rooms: 133, meters: 14, energies: ['electricity','gas','water','districtHeat'], type: 'standard' },
    { name: 'Zoku Copenhagen', country: 'DK', addr: 'Nordhavn, Copenhagen', gfa: '6,140', rooms: 160, meters: 18, energies: ['electricity','water','districtHeat','hotWater'], type: 'standard' },
    { name: 'Zoku Vienna', country: 'DE', addr: 'Schwedenplatz, Vienna', gfa: '5,210', rooms: 134, meters: 12, energies: ['electricity','gas','water'], type: 'standard' },
    { name: 'Zoku Paris', country: 'FR', addr: '42 Rue de Rivoli, Paris', gfa: '3,980', rooms: 108, meters: 0, energies: ['electricity','gas','water'], type: 'monthly_usage' },
    { name: 'Zoku London Stratford', country: 'UK', addr: 'East Village, London', gfa: '5,870', rooms: 152, meters: 16, energies: ['electricity','water','districtCool','districtHeat'], type: 'standard' },
    { name: 'Zoku Tokyo (pilot)', country: 'JP', addr: 'Shibuya, Tokyo', gfa: '2,140', rooms: 64, meters: 0, energies: ['electricity','water'], type: 'monthly_usage' },
  ];

  const card = (p, i) => (
    <div key={i} className="ems-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 84, background: `linear-gradient(135deg, ${ENERGY[p.energies[0]].soft}, ${ENERGY[p.energies[1] || p.energies[0]].soft})`, position: 'relative', borderBottom: '1px solid var(--border-soft)' }}>
        <div style={{ position: 'absolute', top: 12, left: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Flag code={p.country} size={16}/>
          <span style={{ fontSize: 11, color: 'var(--fg-secondary)', fontWeight: 500 }}>{p.country}</span>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          {p.type === 'monthly_usage' ? (
            <span className="ems-pill" style={{ background: 'var(--surface-1)', color: 'var(--fg-secondary)', borderColor: 'var(--border-soft)' }}>Monthly usage</span>
          ) : (
            <span className="ems-pill" style={{ background: 'var(--surface-1)', color: 'var(--fg-secondary)', borderColor: 'var(--border-soft)' }}>Metered</span>
          )}
        </div>
        <div style={{ position: 'absolute', bottom: -22, left: 16, width: 44, height: 44, borderRadius: 12, background: 'var(--surface-1)', border: '1px solid var(--border-soft)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-card)' }}>
          <Ic.Building style={{ width: 20, height: 20, color: 'var(--fg-secondary)' }}/>
        </div>
      </div>
      <div style={{ padding: '32px 16px 16px' }}>
        <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{p.name}</div>
        <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Ic.Map style={{ width: 11, height: 11 }}/>{p.addr}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 16 }}>
          <div className="ems-muted-panel" style={{ padding: 10 }}>
            <div style={{ fontSize: 10, color: 'var(--fg-tertiary)', textTransform: 'uppercase', letterSpacing: 0.04 }}>GFA m²</div>
            <div className="ems-num" style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{p.gfa}</div>
          </div>
          <div className="ems-muted-panel" style={{ padding: 10 }}>
            <div style={{ fontSize: 10, color: 'var(--fg-tertiary)', textTransform: 'uppercase', letterSpacing: 0.04 }}>Rooms</div>
            <div className="ems-num" style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{p.rooms}</div>
          </div>
          <div className="ems-muted-panel" style={{ padding: 10 }}>
            <div style={{ fontSize: 10, color: 'var(--fg-tertiary)', textTransform: 'uppercase', letterSpacing: 0.04 }}>Meters</div>
            <div className="ems-num" style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{p.meters || '—'}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
          {p.energies.map(e => {
            const en = ENERGY[e]; const Icon = en.icon;
            return (
              <span key={e} className="ems-pill" style={{ background: en.soft, color: en.color, height: 22, fontSize: 11 }}>
                <Icon style={{ width: 11, height: 11 }}/>{en.label}
              </span>
            );
          })}
        </div>
      </div>
      <div style={{ padding: 12, borderTop: '1px solid var(--border-soft)', display: 'flex', gap: 8 }}>
        <button className="ems-btn ems-btn--accent ems-btn--sm" style={{ flex: 1 }}>Open<Ic.ChevR style={{ width: 12, height: 12 }}/></button>
        <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.Edit style={{ width: 14, height: 14 }}/></button>
        <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.More style={{ width: 14, height: 14 }}/></button>
      </div>
    </div>
  );

  return (
    <div className="ems" style={{ width: mobile ? 390 : 1440, minHeight: mobile ? 844 : 900 }}>
      <AppHeader propertyName={null} mobile={mobile}/>

      <div style={{ padding: mobile ? '20px 16px 32px' : '32px 32px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, letterSpacing: 0.08, textTransform: 'uppercase' }}>Properties</div>
            <div className="ems-h1" style={{ fontSize: mobile ? 22 : 26, marginTop: 4 }}>Welcome back, Maria</div>
            <div style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 4 }}>{props.length} properties · 4 currently complete for April</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <Ic.Search style={{ position: 'absolute', left: 12, top: 11, width: 14, height: 14, color: 'var(--fg-tertiary)' }}/>
              <input className="ems-input" placeholder="Search properties" style={{ paddingLeft: 34, width: mobile ? '100%' : 240 }}/>
            </div>
            <button className="ems-btn ems-btn--outline"><Ic.Filter style={{ width: 14, height: 14 }}/>Filter</button>
            <button className="ems-btn ems-btn--accent"><Ic.Plus style={{ width: 14, height: 14 }}/>Add property</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: 16 }}>
          {props.map(card)}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Dashboard
// ============================================================
function DashboardScreen({ mobile = false }) {
  const [tab, setTab] = useStateB('Overview');
  const subtabs = ['Overview', 'Year-over-Year', 'Seasonality', 'KPI Detail'];

  const KPI = ({ kind, title, value, unit, delta, deltaKind = 'up' }) => {
    const e = ENERGY[kind]; const Icon = e.icon;
    return (
      <div className="ems-card" style={{ padding: 18, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 9, background: e.soft, color: e.color, display: 'grid', placeItems: 'center' }}>
              <Icon style={{ width: 14, height: 14 }}/>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-secondary)', fontWeight: 500 }}>{title}</div>
          </div>
          <span className="ems-pill" style={{ background: deltaKind === 'down' ? 'var(--status-success-soft)' : 'var(--status-danger-soft)', color: deltaKind === 'down' ? 'var(--status-success)' : 'var(--status-danger)' }}>
            {deltaKind === 'down' ? <Ic.Down style={{ width: 11, height: 11 }}/> : <Ic.Up style={{ width: 11, height: 11 }}/>} {delta}
          </span>
        </div>
        <div className="ems-num" style={{ fontSize: 26, fontWeight: 600, marginTop: 14 }}>
          {value} <span style={{ fontSize: 12, color: 'var(--fg-tertiary)', fontWeight: 500 }}>{unit}</span>
        </div>
        <div style={{ marginTop: 8, marginLeft: -4 }}>
          <Sparkline color={e.color} fill w={mobile ? 140 : 200} h={32}/>
        </div>
      </div>
    );
  };

  return (
    <div className="ems" style={{ width: mobile ? 390 : 1440, minHeight: mobile ? 1100 : 1100 }}>
      <AppHeader tab="Dashboard" mobile={mobile}/>

      {/* Subtabs */}
      <div style={{ borderBottom: '1px solid var(--border-soft)', background: 'var(--surface-1)' }}>
        <div style={{ display: 'flex', gap: 4, padding: mobile ? '0 16px' : '0 32px', overflow: mobile ? 'auto' : 'visible' }}>
          {subtabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              border: 'none', background: 'transparent', padding: '14px 4px', marginRight: 18,
              fontSize: 13, fontWeight: t === tab ? 600 : 500,
              color: t === tab ? 'var(--fg-primary)' : 'var(--fg-tertiary)',
              borderBottom: `2px solid ${t === tab ? 'var(--accent)' : 'transparent'}`,
              cursor: 'pointer', whiteSpace: 'nowrap',
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: mobile ? '16px' : '24px 32px 40px' }}>
        {/* Filters */}
        <div className="ems-card" style={{ padding: 14, marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <span className="ems-label">Energy</span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['electricity','gas','water','districtHeat'].map(k => <EnergyChip key={k} kind={k} active={k === 'electricity' || k === 'water'}/>)}
          </div>
          {!mobile && <div style={{ width: 1, height: 24, background: 'var(--border-soft)', margin: '0 6px' }}/>}
          <span className="ems-label">Year</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {['2025','2024','2023','2022'].map((y, i) => <span key={y} className="ems-chip" data-active={i === 0}>{y}</span>)}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <button className="ems-btn ems-btn--outline ems-btn--sm"><Ic.Layers style={{ width: 13, height: 13 }}/> Compare mode</button>
            <button className="ems-btn ems-btn--outline ems-btn--sm"><Ic.Info style={{ width: 13, height: 13 }}/> Methodology</button>
          </div>
        </div>

        {/* KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
          <KPI kind="electricity" title="Electricity" value="824,210" unit="kWh" delta="6.2%" deltaKind="down"/>
          <KPI kind="gas" title="Gas" value="142,830" unit="m³" delta="3.4%" deltaKind="up"/>
          <KPI kind="water" title="Water" value="11,420" unit="m³" delta="2.1%" deltaKind="down"/>
          <KPI kind="districtHeat" title="District heat" value="486,210" unit="kWh" delta="8.6%" deltaKind="down"/>
        </div>

        {/* Main charts */}
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '2fr 1fr', gap: 16 }}>
          <div className="ems-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
              <div>
                <div className="ems-h2">Monthly consumption</div>
                <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>Stacked by energy type — kWh equivalent</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.Settings style={{ width: 14, height: 14 }}/></button>
                <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.Download style={{ width: 14, height: 14 }}/></button>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <StackedBars w={mobile ? 360 : 720} h={220}/>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 10.5, color: 'var(--fg-tertiary)' }}>
              {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => <span key={m}>{m}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 14, marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-soft)', flexWrap: 'wrap' }}>
              {['electricity','gas','water'].map(k => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                  <EnergyDot kind={k}/> <span style={{ color: 'var(--fg-secondary)' }}>{ENERGY[k].label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ems-card" style={{ padding: 20 }}>
            <div className="ems-h2">YoY change</div>
            <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2, marginBottom: 16 }}>vs same month last year</div>
            {[
              { kind: 'electricity', val: '−6.2%', dir: 'down' },
              { kind: 'gas', val: '+3.4%', dir: 'up' },
              { kind: 'water', val: '−2.1%', dir: 'down' },
              { kind: 'districtHeat', val: '−8.6%', dir: 'down' },
            ].map(r => {
              const e = ENERGY[r.kind]; const Icon = e.icon;
              return (
                <div key={r.kind} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--border-soft)' }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: e.soft, color: e.color, display: 'grid', placeItems: 'center' }}>
                    <Icon style={{ width: 13, height: 13 }}/>
                  </div>
                  <div style={{ flex: 1, fontSize: 13 }}>{e.label}</div>
                  <div style={{ flex: 1.4 }}><Sparkline color={e.color} w={70} h={20}/></div>
                  <div className="ems-num" style={{ fontSize: 13, fontWeight: 600, color: r.dir === 'down' ? 'var(--status-success)' : 'var(--status-danger)' }}>{r.val}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lower row: per-room-night and per-m2 */}
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 16, marginTop: 16 }}>
          {[['Per m²', 'kWh / m²', 'electricity'], ['Per room-night', 'kWh / RN', 'gas']].map(([title, unit, kind]) => (
            <div key={title} className="ems-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <div className="ems-h2">{title}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>{unit}</div>
                </div>
              </div>
              <div className="ems-num" style={{ fontSize: 28, fontWeight: 600, marginTop: 14 }}>
                {kind === 'electricity' ? '171.0' : '29.6'}
                <span style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginLeft: 6 }}>{unit}</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <LineChart w={mobile ? 340 : 540} h={140} series={[{ color: ENERGY[kind].color, data: [22,28,26,32,30,34,32,38,34,40,36,42] }]}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.PropertiesScreen = PropertiesScreen;
window.DashboardScreen = DashboardScreen;
