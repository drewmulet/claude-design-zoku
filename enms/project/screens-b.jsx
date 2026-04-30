/* global React, Ic, ENERGY, StatusPill, EnergyDot, EnergyChip, Flag, Sparkline, BarSeries, LineChart, Avatar, Toggle, AppHeader, Meta */
const { useState: useStateC } = React;

// ============================================================
// Meters screen — raw + derived layers
// ============================================================
function MetersScreen({ mobile = false }) {
  const meters = [
    { id: 'E-01', label: 'Main electricity', kind: 'electricity', readings: 142, derived: 36, status: 'active' },
    { id: 'G-01', label: 'Boiler gas', kind: 'gas', readings: 64, derived: 36, status: 'active' },
    { id: 'W-01', label: 'Cold water in', kind: 'water', readings: 48, derived: 36, status: 'active' },
    { id: 'H-01', label: 'District heating', kind: 'districtHeat', readings: 38, derived: 32, status: 'active', expanded: true },
    { id: 'HW-01', label: 'Hot water (DHW)', kind: 'hotWater', readings: 28, derived: 24, status: 'inactive' },
  ];

  const Header = (
    <>
      <AppHeader tab="Meters" mobile={mobile}/>
      <div style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-soft)' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: mobile ? '14px 16px' : '20px 32px', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div className="ems-h1" style={{ fontSize: mobile ? 20 : 24 }}>Meters</div>
            <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>5 active · last upload 2 days ago · 142 raw readings this year</div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginLeft: 'auto', flexWrap: 'wrap' }}>
            <button className="ems-btn ems-btn--outline ems-btn--sm"><Ic.Download style={{ width: 13, height: 13 }}/>Export</button>
            <button className="ems-btn ems-btn--outline ems-btn--sm">Recalculate</button>
            <button className="ems-btn ems-btn--outline"><Ic.Upload style={{ width: 14, height: 14 }}/>Upload readings</button>
            <button className="ems-btn ems-btn--accent"><Ic.Plus style={{ width: 14, height: 14 }}/>Add meter</button>
          </div>
        </div>
        {/* Sub-tabs Meters / Groups */}
        <div style={{ display: 'flex', gap: 4, padding: mobile ? '0 16px' : '0 32px' }}>
          {['Meters','Groups'].map((t,i) => (
            <button key={t} style={{
              border: 'none', background: 'transparent', padding: '12px 4px', marginRight: 18,
              fontSize: 13, fontWeight: i === 0 ? 600 : 500,
              color: i === 0 ? 'var(--fg-primary)' : 'var(--fg-tertiary)',
              borderBottom: `2px solid ${i === 0 ? 'var(--accent)' : 'transparent'}`, cursor: 'pointer',
            }}>{t}</button>
          ))}
        </div>
      </div>
    </>
  );

  const MeterCard = ({ m }) => {
    const e = ENERGY[m.kind]; const Icon = e.icon;
    return (
      <div className="ems-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: e.soft, color: e.color, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <Icon style={{ width: 18, height: 18 }}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{m.label}</div>
              <span style={{ fontSize: 11, color: 'var(--fg-tertiary)', fontFamily: 'var(--font-mono)' }}>{m.id}</span>
              <StatusPill kind={m.status}/>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 4, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <span><b style={{ color: 'var(--fg-secondary)' }}>{m.readings}</b> raw readings</span>
              <span><b style={{ color: 'var(--fg-secondary)' }}>{m.derived}</b> derived months</span>
              <span>last reading 2025-04-22</span>
            </div>
          </div>
          {!mobile && <Sparkline color={e.color} w={120} h={32} fill/>}
          <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.More style={{ width: 14, height: 14 }}/></button>
          <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm">{m.expanded ? <Ic.ChevD style={{ width: 14, height: 14 }}/> : <Ic.ChevR style={{ width: 14, height: 14 }}/>}</button>
        </div>

        {m.expanded && (
          <div style={{ borderTop: '1px solid var(--border-soft)', background: 'var(--surface-2)' }}>
            {/* Layer toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--border-soft)', flexWrap: 'wrap' }}>
              <div style={{ display: 'inline-flex', background: 'var(--surface-1)', border: '1px solid var(--border-soft)', borderRadius: 10, padding: 3 }}>
                <button className="ems-btn ems-btn--sm" style={{ background: 'var(--fg-primary)', color: 'var(--surface-1)', height: 28 }}>
                  <Ic.Layers style={{ width: 12, height: 12 }}/>Raw readings
                </button>
                <button className="ems-btn ems-btn--ghost ems-btn--sm" style={{ height: 28 }}>Derived monthly</button>
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-tertiary)' }}>
                Raw = meter snapshots · Derived = monthly estimates from raw deltas
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                <button className="ems-btn ems-btn--outline ems-btn--sm"><Ic.Plus style={{ width: 13, height: 13 }}/>Add reading</button>
                <button className="ems-btn ems-btn--outline ems-btn--sm"><Ic.Download style={{ width: 13, height: 13 }}/>CSV</button>
              </div>
            </div>

            {/* Raw readings table */}
            <div style={{ overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
                <thead>
                  <tr style={{ background: 'var(--surface-muted)', textAlign: 'left' }}>
                    {['Date','Reading (kWh)','Δ since last','Source','Status',''].map((h,i) => (
                      <th key={i} style={{ padding: '10px 14px', fontWeight: 600, color: 'var(--fg-secondary)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.04, whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['2025-04-22', '482,140', '+12,820', 'Manual', 'ok'],
                    ['2025-03-25', '469,320', '+14,110', 'Upload', 'ok'],
                    ['2025-02-26', '455,210', '+9,820',  'Upload', 'anomaly'],
                    ['2025-01-28', '445,390', '+12,440', 'Manual', 'ok'],
                    ['2024-12-30', '432,950', '+13,210', 'Upload', 'ok'],
                  ].map((r, i) => (
                    <tr key={i} style={{ borderTop: '1px solid var(--border-soft)' }}>
                      <td style={{ padding: '10px 14px', whiteSpace: 'nowrap' }}>{r[0]}</td>
                      <td style={{ padding: '10px 14px', fontVariantNumeric: 'tabular-nums' }}>{r[1]}</td>
                      <td style={{ padding: '10px 14px', fontVariantNumeric: 'tabular-nums', color: 'var(--fg-secondary)' }}>{r[2]}</td>
                      <td style={{ padding: '10px 14px', color: 'var(--fg-tertiary)' }}>{r[3]}</td>
                      <td style={{ padding: '10px 14px' }}>
                        {r[4] === 'anomaly'
                          ? <span className="ems-pill" style={{ background: 'var(--status-warning-soft)', color: '#92580B' }}><Ic.Alert style={{ width: 11, height: 11 }}/>Anomaly</span>
                          : <span className="ems-pill" style={{ background: 'var(--status-success-soft)', color: 'var(--status-success)' }}><Ic.Check style={{ width: 11, height: 11 }}/>OK</span>}
                      </td>
                      <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                        <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.More style={{ width: 14, height: 14 }}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Derived layer mini-summary */}
            <div style={{ padding: 16, borderTop: '1px solid var(--border-soft)', display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 14 }}>
              <div>
                <div className="ems-label">Derived monthly estimates</div>
                <div style={{ fontSize: 11.5, color: 'var(--fg-tertiary)', marginTop: 4 }}>Recalculated from raw deltas. View-only on this layer; edit raw readings to change them.</div>
              </div>
              <div><BarSeries data={[31,28,26,33,30,29,32,37,34,30,28,32]} color={e.color} h={70}/></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="ems" style={{ width: mobile ? 390 : 1440, minHeight: 1000 }}>
      {Header}
      <div style={{ padding: mobile ? '16px' : '24px 32px 40px', display: 'grid', gap: 12 }}>
        {meters.map(m => <MeterCard key={m.id} m={m}/>)}
      </div>
    </div>
  );
}

// ============================================================
// Monthly Usage screen
// ============================================================
function UsageScreen({ mobile = false }) {
  const groups = [
    { kind: 'electricity', unit: 'kWh', annual: 184_320 },
    { kind: 'gas', unit: 'm³', annual: 28_910 },
    { kind: 'water', unit: 'm³', annual: 3_410 },
  ];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const sample = [16210, 14890, 15320, 14180, 13420, 12110, 11820, 12440, 13210, 14180, 15890, 16850];

  return (
    <div className="ems" style={{ width: mobile ? 390 : 1440, minHeight: 1000 }}>
      <AppHeader tab="Usage" propertyName="Zoku Paris" mobile={mobile}/>
      <div style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--border-soft)', padding: mobile ? '14px 16px' : '20px 32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <div>
            <div className="ems-h1" style={{ fontSize: mobile ? 20 : 24 }}>Monthly usage</div>
            <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>Manual entry property · 3 energy types tracked</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div className="ems-pill" style={{ background: 'var(--status-warning-soft)', color: '#92580B', height: 30, fontSize: 12 }}>
              <Ic.Alert style={{ width: 12, height: 12 }}/>Unsaved changes
            </div>
            <button className="ems-btn ems-btn--outline">Discard</button>
            <button className="ems-btn ems-btn--accent"><Ic.Check style={{ width: 14, height: 14 }}/>Save</button>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
          {['2025','2024','2023'].map((y,i) => <span key={y} className="ems-chip" data-active={i===0}>{y}</span>)}
          <button className="ems-btn ems-btn--ghost ems-btn--sm"><Ic.Plus style={{ width: 13, height: 13 }}/>Add year</button>
        </div>
      </div>

      <div style={{ padding: mobile ? '16px' : '24px 32px 40px', display: 'grid', gap: 16 }}>
        {groups.map(g => {
          const e = ENERGY[g.kind]; const Icon = e.icon;
          return (
            <div key={g.kind} className="ems-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16, borderBottom: '1px solid var(--border-soft)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: e.soft, color: e.color, display: 'grid', placeItems: 'center' }}>
                  <Icon style={{ width: 16, height: 16 }}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{e.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--fg-tertiary)', marginTop: 2 }}>Annual total · 2025</div>
                </div>
                <div className="ems-num" style={{ fontSize: 18, fontWeight: 600 }}>
                  {g.annual.toLocaleString()} <span style={{ fontSize: 12, color: 'var(--fg-tertiary)', fontWeight: 500 }}>{g.unit}</span>
                </div>
                <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.More style={{ width: 14, height: 14 }}/></button>
              </div>

              {/* Month grid */}
              <div style={{ padding: 16, display: 'grid', gridTemplateColumns: mobile ? 'repeat(3, 1fr)' : 'repeat(6, 1fr)', gap: 10 }}>
                {months.map((m, i) => {
                  const dirty = i === 3;
                  return (
                    <div key={m} style={{
                      borderRadius: 10, border: `1px solid ${dirty ? e.color : 'var(--border-soft)'}`,
                      background: dirty ? e.soft : 'var(--surface-2)', padding: 8
                    }}>
                      <div style={{ fontSize: 10.5, color: 'var(--fg-tertiary)', textTransform: 'uppercase', letterSpacing: 0.04, fontWeight: 600 }}>{m}</div>
                      <input
                        defaultValue={(sample[i] * (g.kind === 'gas' ? 0.16 : g.kind === 'water' ? 0.018 : 1)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        style={{
                          width: '100%', border: 'none', background: 'transparent', padding: 0, marginTop: 4,
                          fontSize: 14, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--fg-primary)', outline: 'none',
                        }}
                      />
                      <div style={{ fontSize: 10, color: 'var(--fg-tertiary)' }}>{g.unit}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        <button className="ems-btn ems-btn--outline" style={{ height: 48, justifyContent: 'center' }}>
          <Ic.Plus style={{ width: 14, height: 14 }}/>Add energy type
        </button>
      </div>
    </div>
  );
}

window.MetersScreen = MetersScreen;
window.UsageScreen = UsageScreen;
