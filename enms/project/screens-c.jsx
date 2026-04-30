/* global React, Ic, ENERGY, StatusPill, EnergyDot, EnergyChip, Flag, Sparkline, BarSeries, LineChart, Avatar, Toggle, AppHeader */
const { useState: useStateD } = React;

// ============================================================
// Login screen
// ============================================================
function LoginScreen({ mobile = false }) {
  return (
    <div className="ems" style={{ width: mobile ? 390 : 1440, minHeight: mobile ? 844 : 900, display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', overflow: 'hidden' }}>
      {!mobile && (
        <div style={{
          background: 'linear-gradient(135deg, #0B1220 0%, #1A2332 60%, #0F4F3D 100%)', position: 'relative',
          color: 'white', padding: 48, display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="assets/zoku_logo.png" alt="Zoku" style={{ height: 22, width: 'auto', display: 'block' }}/>
            <span style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,.7)', borderLeft: '1px solid rgba(255,255,255,.2)', paddingLeft: 10, letterSpacing: 0.06, textTransform: 'uppercase' }}>EnMS</span>
          </div>
          <div style={{ marginTop: 'auto' }}>
            <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Energy intelligence<br/>for every property.
            </div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,.65)', marginTop: 14, maxWidth: 360 }}>
              Track meters, monthly usage and cross-property trends in one calm dashboard.
            </div>
            <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {Object.values(ENERGY).slice(0,5).map((e, i) => {
                const Icon = e.icon;
                return (
                  <div key={i} style={{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.1)', padding: '10px 14px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon style={{ width: 14, height: 14, color: e.color }}/>
                    <span style={{ fontSize: 12 }}>{e.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div style={{ background: 'var(--app-bg)', padding: mobile ? 24 : 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="ems-card" style={{ width: '100%', maxWidth: 380, padding: 32 }}>
          <img src="assets/zoku_logo.png" alt="Zoku" style={{ height: 22, width: 'auto', display: 'block', marginBottom: 18, filter: 'invert(1)' }}/>
          <div className="ems-h1" style={{ fontSize: 22 }}>Welcome back</div>
          <div style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 4 }}>Sign in to your EnMS workspace.</div>

          <div style={{ display: 'grid', gap: 14, marginTop: 28 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)', marginBottom: 6, display: 'block' }}>Email</label>
              <input className="ems-input" defaultValue="maria@zoku.com"/>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)' }}>Password</label>
                <a style={{ fontSize: 12, color: 'var(--accent)', textDecoration: 'none', fontWeight: 500 }}>Forgot?</a>
              </div>
              <input className="ems-input" type="password" defaultValue="••••••••••"/>
            </div>
            <button className="ems-btn ems-btn--accent" style={{ height: 42, marginTop: 4 }}>Sign in</button>
          </div>

          <div style={{ fontSize: 11.5, color: 'var(--fg-tertiary)', marginTop: 24, textAlign: 'center' }}>
            Internal tool · Zoku properties only
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Modal stack sample (Profile, Drill-down, Notifications, Confirm)
// ============================================================
function ModalsScreen() {
  const Modal = ({ title, sub, children, w = 460, footer }) => (
    <div className="ems-card" style={{ width: w, padding: 0, overflow: 'hidden', boxShadow: 'var(--shadow-modal)', borderRadius: 'var(--r-modal)' }}>
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border-soft)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div className="ems-h2">{title}</div>
            {sub && <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 4 }}>{sub}</div>}
          </div>
          <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.X style={{ width: 14, height: 14 }}/></button>
        </div>
      </div>
      <div style={{ padding: 24 }}>{children}</div>
      {footer && <div style={{ padding: 16, borderTop: '1px solid var(--border-soft)', background: 'var(--surface-2)', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>{footer}</div>}
    </div>
  );

  return (
    <div className="ems ems-dotted-bg" style={{ width: 1440, padding: 40, minHeight: 1100 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, letterSpacing: 0.08, textTransform: 'uppercase' }}>Patterns</div>
        <div className="ems-h1" style={{ fontSize: 26, marginTop: 4 }}>Modal & sheet patterns</div>
        <div style={{ fontSize: 13, color: 'var(--fg-secondary)', marginTop: 4, maxWidth: 600 }}>One language across confirm, profile, drill-down, and notification surfaces. All scroll internally past mobile breakpoints.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32, justifyItems: 'center' }}>
        {/* Profile */}
        <Modal title="Profile & settings" sub="Personal preferences for your EnMS account." footer={<>
          <button className="ems-btn ems-btn--ghost">Cancel</button>
          <button className="ems-btn ems-btn--accent">Save changes</button>
        </>}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 18, borderBottom: '1px solid var(--border-soft)', marginBottom: 18 }}>
            <Avatar name="MS" size={48}/>
            <div>
              <div style={{ fontWeight: 600 }}>Maria Schoenfeld</div>
              <div style={{ fontSize: 12, color: 'var(--fg-tertiary)' }}>maria@zoku.com · Admin</div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)', marginBottom: 6, display: 'block' }}>Display name</label>
              <input className="ems-input" defaultValue="Maria Schoenfeld"/>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)', marginBottom: 6, display: 'block' }}>Theme</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Light','Dark','System'].map((t,i) => <span key={t} className="ems-chip" data-active={i===0}>{t}</span>)}
              </div>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)', marginBottom: 6, display: 'block' }}>Change password</label>
              <button className="ems-btn ems-btn--outline" style={{ width: '100%', justifyContent: 'space-between' }}>Send reset email <Ic.ChevR style={{ width: 13, height: 13 }}/></button>
            </div>
          </div>
        </Modal>

        {/* Confirm destructive */}
        <Modal w={420} title="Disable Adjusted Gas?" sub="Recalculations will revert to raw consumption.">
          <div style={{ background: 'var(--status-danger-soft)', borderRadius: 10, padding: 12, fontSize: 12.5, color: '#7F1D1D', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <Ic.Alert style={{ width: 16, height: 16, flexShrink: 0, marginTop: 2 }}/>
            <div>This affects all dashboards and exports for this property. The change cannot be undone automatically.</div>
          </div>
          <div style={{ marginTop: 18 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)', marginBottom: 6, display: 'block' }}>Type CONFIRM to disable</label>
            <input className="ems-input" placeholder="CONFIRM"/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
            <button className="ems-btn ems-btn--ghost">Cancel</button>
            <button className="ems-btn ems-btn--danger">Disable</button>
          </div>
        </Modal>

        {/* Drill-down */}
        <Modal w={520} title="March electricity drill-down" sub="By meter · 2025-03-01 → 2025-03-31">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 18 }}>
            {[['Total','68,420 kWh'],['Per m²','14.2 / m²'],['Per RN','17.8 / RN']].map(([l,v]) => (
              <div key={l} className="ems-muted-panel" style={{ padding: 12 }}>
                <div style={{ fontSize: 11, color: 'var(--fg-tertiary)' }}>{l}</div>
                <div className="ems-num" style={{ fontWeight: 600, marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
          <BarSeries data={[28,38,42,36,44,52,48,40,32,36,30,28]} color="var(--energy-electricity)" h={120}/>
        </Modal>

        {/* Notifications sheet */}
        <Modal w={480} title="Notifications" sub="Property: Zoku Amsterdam">
          <div style={{ display: 'flex', gap: 4, marginBottom: 14, paddingBottom: 8, borderBottom: '1px solid var(--border-soft)' }}>
            {['Open (3)','Resolved','All','History'].map((t,i) => (
              <button key={t} style={{ border: 'none', background: i===0?'var(--surface-muted)':'transparent', borderRadius: 8, padding: '6px 10px', fontSize: 12.5, fontWeight: i===0?600:500, color: i===0?'var(--fg-primary)':'var(--fg-tertiary)', cursor: 'pointer' }}>{t}</button>
            ))}
          </div>
          {[
            { sev: 'danger', title: 'Anomaly: E-01 reading +47% over expected', meta: '2 hours ago' },
            { sev: 'warning', title: 'March missing for boiler gas (G-01)', meta: 'yesterday' },
            { sev: 'info', title: 'Operational data updated by admin', meta: '3 days ago' },
          ].map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: i < 2 ? '1px solid var(--border-soft)' : 'none' }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                background: n.sev === 'danger' ? 'var(--status-danger)' : n.sev === 'warning' ? 'var(--status-warning)' : 'var(--status-info)'
              }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{n.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--fg-tertiary)', marginTop: 2 }}>{n.meta}</div>
              </div>
              <button className="ems-btn ems-btn--ghost ems-btn--sm">Resolve</button>
            </div>
          ))}
        </Modal>
      </div>
    </div>
  );
}

// ============================================================
// Mini-screens cluster: Operational + Comparison + Experimental + Admin
// (Showing as compact spec cards rather than fully rendered.)
// ============================================================
function SecondaryScreen({ which, mobile = false }) {
  if (which === 'operational') {
    return (
      <div className="ems" style={{ width: mobile ? 390 : 1440, minHeight: 800 }}>
        <AppHeader tab="Operational" mobile={mobile}/>
        <div style={{ padding: mobile ? 16 : '24px 32px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
            <div>
              <div className="ems-h1" style={{ fontSize: mobile ? 20 : 24 }}>Operational data</div>
              <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>GFA, room counts, room nights — drives all per-m² and per-RN KPIs.</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="ems-pill" style={{ background: 'var(--status-warning-soft)', color: '#92580B' }}><Ic.Alert style={{ width: 12, height: 12 }}/>Unsaved changes</span>
              <button className="ems-btn ems-btn--accent">Save</button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(2, 1fr)', gap: 16 }}>
            <div className="ems-card" style={{ padding: 20 }}>
              <div className="ems-h3" style={{ marginBottom: 14 }}>Property dimensions</div>
              <div style={{ display: 'grid', gap: 14 }}>
                <Field label="GFA (m²)" value="4,820"/>
                <Field label="Number of rooms" value="133"/>
                <Field label="Opening year" value="2017"/>
              </div>
            </div>
            <div className="ems-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div className="ems-h3">Room nights per year</div>
                <button className="ems-btn ems-btn--outline ems-btn--sm"><Ic.Plus style={{ width: 13, height: 13 }}/>Add year</button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--fg-tertiary)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.04 }}>
                    <th style={{ padding: '8px 0' }}>Year</th><th>Room nights</th><th></th>
                  </tr>
                </thead>
                <tbody>
                  {[['2025','38,210'],['2024','42,810'],['2023','41,950'],['2022','39,820']].map((r,i) => (
                    <tr key={i} style={{ borderTop: '1px solid var(--border-soft)' }}>
                      <td style={{ padding: '12px 0' }}>{r[0]}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{r[1]}</td>
                      <td style={{ textAlign: 'right' }}><button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.Edit style={{ width: 13, height: 13 }}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (which === 'comparison') {
    return (
      <div className="ems" style={{ width: 1440, minHeight: 900 }}>
        <AppHeader tab="Comparison"/>
        <div style={{ padding: '24px 32px' }}>
          <div className="ems-h1" style={{ marginBottom: 4 }}>Cross-property comparison</div>
          <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginBottom: 20 }}>Compare consumption, intensity and trends across the portfolio.</div>

          <div className="ems-card" style={{ padding: 14, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
            <span className="ems-label">Properties</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {['NL','DK','UK','FR'].map(c => (
                <span key={c} className="ems-chip" data-active={c !== 'FR'}><Flag code={c} size={12}/>{c}</span>
              ))}
            </div>
            <span className="ems-label" style={{ marginLeft: 8 }}>Energy</span>
            <EnergyChip kind="electricity" active/>
            <span className="ems-label" style={{ marginLeft: 8 }}>Metric</span>
            <span className="ems-chip" data-active="true">Per m²</span>
            <span className="ems-chip">Per RN</span>
            <span className="ems-chip">Annual</span>
            <button className="ems-btn ems-btn--outline ems-btn--sm" style={{ marginLeft: 'auto' }}><Ic.Download style={{ width: 13, height: 13 }}/>CSV</button>
          </div>

          <div className="ems-card" style={{ padding: 24 }}>
            <div className="ems-h2" style={{ marginBottom: 18 }}>Electricity per m² · 2025</div>
            <LineChart w={1300} h={260} series={[
              { color: 'var(--energy-electricity)', data: [22,28,26,32,30,34,32,38,34,40,36,42] },
              { color: 'var(--energy-water)', data: [18,22,24,20,28,32,30,34,28,32,30,34] },
              { color: 'var(--energy-gas)', data: [14,18,20,16,24,28,26,30,24,28,26,30] },
            ]}/>
          </div>
        </div>
      </div>
    );
  }

  if (which === 'experimental') {
    return (
      <div className="ems" style={{ width: 1440, minHeight: 800 }}>
        <AppHeader tab="Experimental"/>
        <div style={{ padding: '24px 32px' }}>
          <div className="ems-h1" style={{ marginBottom: 4 }}>Experimental features</div>
          <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginBottom: 20 }}>Property-level toggles. Admin-only.</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { title: 'Comparison mode', desc: 'Visual offset + secondary axis to compare prior periods on every chart.', enabled: true },
              { title: 'Adjusted gas', desc: 'Estimate non-DHW gas using hot-water deltas and configurable ΔT.', enabled: false },
            ].map((f,i) => (
              <div key={i} className="ems-card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div>
                    <div className="ems-h2">{f.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--fg-secondary)', marginTop: 6, lineHeight: 1.5, maxWidth: 380 }}>{f.desc}</div>
                  </div>
                  <Toggle on={f.enabled}/>
                </div>
                {f.enabled ? (
                  <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
                    <StatusPill kind="active" label="Enabled"/>
                    <button className="ems-btn ems-btn--outline ems-btn--sm">Configure</button>
                    <button className="ems-btn ems-btn--ghost ems-btn--sm" style={{ color: 'var(--status-danger)' }}>Disable</button>
                  </div>
                ) : (
                  <div style={{ marginTop: 18, padding: 12, background: 'var(--status-warning-soft)', borderRadius: 10, fontSize: 12, color: '#92580B', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Ic.Alert style={{ width: 13, height: 13 }}/>Hot water meter required — not yet configured.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (which === 'admin') {
    return (
      <div className="ems" style={{ width: 1440, minHeight: 900 }}>
        <AppHeader propertyName={null}/>
        <div style={{ padding: '24px 32px' }}>
          <div className="ems-h1" style={{ marginBottom: 4 }}>User management</div>
          <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginBottom: 20 }}>Admin-only · 3 roles, last-admin protection enforced.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
            {[
              { role: 'Admin', desc: 'Full access incl. users, settings, destructive actions.', count: 3, color: 'var(--accent)' },
              { role: 'Editor', desc: 'Add/upload/edit readings where allowed.', count: 8, color: 'var(--status-info)' },
              { role: 'Viewer', desc: 'Read-only access — polished, not chaotic.', count: 14, color: 'var(--fg-tertiary)' },
            ].map(r => (
              <div key={r.role} className="ems-card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="ems-h3">{r.role}</div>
                  <span className="ems-pill" style={{ background: 'var(--surface-muted)', color: 'var(--fg-secondary)' }}>{r.count}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--fg-secondary)', marginTop: 8, lineHeight: 1.5 }}>{r.desc}</div>
              </div>
            ))}
          </div>

          <div className="ems-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottom: '1px solid var(--border-soft)' }}>
              <div className="ems-h3">Users</div>
              <button className="ems-btn ems-btn--accent ems-btn--sm"><Ic.Plus style={{ width: 13, height: 13 }}/>Add user</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--surface-muted)', textAlign: 'left' }}>
                  {['User','Email','Role','Last seen',''].map(h => <th key={h} style={{ padding: '12px 16px', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.04, color: 'var(--fg-secondary)', fontWeight: 600 }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Maria Schoenfeld', email: 'maria@zoku.com', role: 'Admin', last: '2 min ago' },
                  { name: 'Jonas Berg', email: 'jonas@zoku.com', role: 'Editor', last: '1 hour ago' },
                  { name: 'Aiko Tanaka', email: 'aiko@zoku.com', role: 'Editor', last: 'yesterday' },
                  { name: 'Ravi Patel', email: 'ravi@zoku.com', role: 'Viewer', last: '3 days ago' },
                ].map((u,i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--border-soft)' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar name={u.name.split(' ').map(s=>s[0]).join('')}/>
                        {u.name}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', color: 'var(--fg-secondary)' }}>{u.email}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className="ems-pill" style={{ background: u.role === 'Admin' ? 'var(--accent-soft)' : u.role === 'Editor' ? 'var(--status-info-soft)' : 'var(--status-neutral-soft)', color: u.role === 'Admin' ? 'var(--accent-soft-fg)' : u.role === 'Editor' ? 'var(--status-info)' : 'var(--fg-secondary)' }}>{u.role}</span>
                    </td>
                    <td style={{ padding: '12px 16px', color: 'var(--fg-tertiary)' }}>{u.last}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <button className="ems-btn ems-btn--ghost ems-btn--icon ems-btn--sm"><Ic.More style={{ width: 14, height: 14 }}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }
  return null;
}

function Field({ label, value }) {
  return (
    <div>
      <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--fg-secondary)', marginBottom: 6, display: 'block' }}>{label}</label>
      <input className="ems-input" defaultValue={value}/>
    </div>
  );
}

window.LoginScreen = LoginScreen;
window.ModalsScreen = ModalsScreen;
window.SecondaryScreen = SecondaryScreen;
