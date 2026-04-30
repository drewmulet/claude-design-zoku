/* global React, Ic, ENERGY, EnergyDot, EnergyChip, Sparkline, BarSeries, LineChart, StackedBars, Avatar, AppHeader, Flag, StatusPill */
// Extra dashboard depth — heatmap, leaderboard, anomaly feed, methodology
function DashboardExtras({ mobile = false }) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const years = ['2025','2024','2023','2022'];

  // Pseudo-random heatmap matrix (4 years × 12 months)
  const matrix = years.map((_, y) => months.map((_, m) => {
    const seasonal = Math.cos(((m - 6) / 12) * Math.PI * 2) * 0.4 + 0.55;
    const trend = 1 - y * 0.04;
    const noise = ((y * 13 + m * 7) % 5) / 25;
    return Math.min(1, Math.max(0.05, seasonal * trend + noise));
  }));

  // Leaderboard fake data
  const leaders = [
    { name: 'Zoku Copenhagen', country: 'DK', val: 142.6, delta: -8.2 },
    { name: 'Zoku Vienna', country: 'DE', val: 158.2, delta: -3.1 },
    { name: 'Zoku Amsterdam', country: 'NL', val: 171.0, delta: -6.2, you: true },
    { name: 'Zoku London', country: 'UK', val: 184.4, delta: 2.8 },
    { name: 'Zoku Paris', country: 'FR', val: 198.1, delta: 4.5 },
  ];
  const max = Math.max(...leaders.map(l => l.val));

  return (
    <div className="ems" style={{ width: mobile ? 390 : 1440, padding: mobile ? 16 : '24px 32px 40px', background: 'var(--app-bg)' }}>
      <div style={{ marginBottom: 16 }}>
        <div className="ems-h2">More dashboard surfaces</div>
        <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>Heatmap · portfolio leaderboard · anomaly feed · methodology card.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.4fr 1fr', gap: 16 }}>
        {/* Heatmap */}
        <div className="ems-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div className="ems-h2">Seasonality heatmap</div>
              <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>Electricity intensity · 4-year window</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--fg-tertiary)' }}>
              <span>low</span>
              <div style={{ display: 'flex', gap: 2 }}>
                {[0.15, 0.35, 0.55, 0.75, 0.95].map((v, i) => (
                  <div key={i} style={{ width: 14, height: 10, borderRadius: 2, background: `color-mix(in oklab, var(--energy-electricity) ${v * 100}%, var(--surface-muted))` }}/>
                ))}
              </div>
              <span>high</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(12, 1fr)', gap: 4, fontSize: 11 }}>
            <span/>
            {months.map(m => <span key={m} style={{ color: 'var(--fg-tertiary)', textAlign: 'center', fontSize: 10 }}>{m[0]}</span>)}
            {years.map((y, yi) => (
              <React.Fragment key={y}>
                <span style={{ color: 'var(--fg-tertiary)', alignSelf: 'center', fontSize: 11, fontVariantNumeric: 'tabular-nums' }}>{y}</span>
                {matrix[yi].map((v, mi) => (
                  <div key={mi} style={{
                    aspectRatio: '1',
                    borderRadius: 4,
                    background: `color-mix(in oklab, var(--energy-electricity) ${v * 100}%, var(--surface-muted))`,
                    border: '1px solid var(--surface-1)'
                  }} title={`${y} ${months[mi]}: ${(v * 220).toFixed(0)} kWh/m²`}/>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Anomaly feed */}
        <div className="ems-card" style={{ padding: 20 }}>
          <div className="ems-h2">Anomaly feed</div>
          <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2, marginBottom: 14 }}>Auto-flagged from raw deltas vs 12-mo baseline.</div>
          {[
            { kind: 'electricity', sev: 'danger', title: '+47% vs baseline', meter: 'E-01 Main', when: '2 hours ago' },
            { kind: 'gas', sev: 'warning', title: 'Mar reading missing', meter: 'G-01 Boiler', when: 'yesterday' },
            { kind: 'water', sev: 'info', title: 'Upload completed (12 rows)', meter: 'W-01', when: '2 days ago' },
            { kind: 'districtHeat', sev: 'warning', title: 'Drift > 6% (90-day)', meter: 'H-01', when: 'last week' },
          ].map((n, i) => {
            const e = ENERGY[n.kind]; const Icon = e.icon;
            const sevColor = n.sev === 'danger' ? 'var(--status-danger)' : n.sev === 'warning' ? 'var(--status-warning)' : 'var(--status-info)';
            return (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderTop: i ? '1px solid var(--border-soft)' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: e.soft, color: e.color, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Icon style={{ width: 14, height: 14 }}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: sevColor, flexShrink: 0 }}/>
                    {n.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--fg-tertiary)', marginTop: 2 }}>{n.meter} · {n.when}</div>
                </div>
                <button className="ems-btn ems-btn--ghost ems-btn--sm">Resolve</button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="ems-card" style={{ padding: 20, marginTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div className="ems-h2">Portfolio leaderboard</div>
            <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>Electricity per m² · 2025 (lower is better)</div>
          </div>
          <button className="ems-btn ems-btn--outline ems-btn--sm">Open in Comparison →</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', color: 'var(--fg-tertiary)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.04 }}>
              <th style={{ padding: '8px 12px 8px 0', width: 40 }}>#</th>
              <th style={{ padding: '8px 0' }}>Property</th>
              <th style={{ padding: '8px 0', width: '40%' }}>Intensity</th>
              <th style={{ padding: '8px 12px', textAlign: 'right' }}>kWh / m²</th>
              <th style={{ padding: '8px 0', textAlign: 'right' }}>YoY</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((l, i) => (
              <tr key={l.name} style={{ borderTop: '1px solid var(--border-soft)', background: l.you ? 'var(--accent-soft)' : 'transparent' }}>
                <td style={{ padding: '12px 12px 12px 0', color: 'var(--fg-tertiary)', fontVariantNumeric: 'tabular-nums' }}>{i + 1}</td>
                <td style={{ padding: '12px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Flag code={l.country} size={14}/>
                    <span style={{ fontWeight: l.you ? 600 : 500 }}>{l.name}</span>
                    {l.you && <span className="ems-pill" style={{ background: 'var(--accent)', color: 'white', height: 18, fontSize: 10 }}>You</span>}
                  </div>
                </td>
                <td style={{ padding: '12px 12px 12px 0' }}>
                  <div style={{ height: 8, background: 'var(--surface-muted)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(l.val / max) * 100}%`, background: l.you ? 'var(--accent)' : 'var(--energy-electricity)', borderRadius: 4 }}/>
                  </div>
                </td>
                <td style={{ padding: '12px 12px', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>{l.val.toFixed(1)}</td>
                <td style={{ padding: '12px 0', textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: l.delta < 0 ? 'var(--status-success)' : 'var(--status-danger)', fontSize: 12 }}>
                  {l.delta > 0 ? '+' : ''}{l.delta.toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Methodology */}
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '2fr 1fr', gap: 16, marginTop: 16 }}>
        <div className="ems-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--status-info-soft)', color: 'var(--status-info)', display: 'grid', placeItems: 'center' }}>
              <Ic.Info style={{ width: 14, height: 14 }}/>
            </div>
            <div className="ems-h2">Methodology</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(2, 1fr)', gap: 14, fontSize: 13, color: 'var(--fg-secondary)', lineHeight: 1.6 }}>
            <div>
              <div className="ems-h3" style={{ marginBottom: 6 }}>Raw vs derived</div>
              Raw readings are absolute meter snapshots stored on upload. Derived monthly estimates are computed from raw deltas plus interpolation across gaps. Edits to raw readings re-trigger the derived layer.
            </div>
            <div>
              <div className="ems-h3" style={{ marginBottom: 6 }}>Adjusted gas</div>
              When enabled, non-DHW gas is estimated by subtracting hot-water heating demand from total gas. Requires a hot-water meter and configured ΔT.
            </div>
            <div>
              <div className="ems-h3" style={{ marginBottom: 6 }}>Per-m² normalization</div>
              All intensity KPIs divide by the property's GFA from Operational. Changes to GFA recompute every chart.
            </div>
            <div>
              <div className="ems-h3" style={{ marginBottom: 6 }}>Per-room-night</div>
              Uses the room-nights ledger by year. Months without recorded room-nights are interpolated from the annual total.
            </div>
          </div>
        </div>

        {/* Cloud sync card */}
        <div className="ems-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--status-success-soft)', color: 'var(--status-success)', display: 'grid', placeItems: 'center' }}>
              <Ic.Cloud style={{ width: 14, height: 14 }}/>
            </div>
            <div className="ems-h2">Sync & history</div>
          </div>
          <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
            {[
              ['Last upload', '2 days ago · maria@'],
              ['Last recalculation', '14 minutes ago · system'],
              ['Pending exports', '0'],
              ['Storage', '142 raw · 3,820 derived'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, paddingBottom: 8, borderBottom: '1px solid var(--border-soft)' }}>
                <span style={{ color: 'var(--fg-tertiary)' }}>{k}</span>
                <span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          <button className="ems-btn ems-btn--outline ems-btn--sm" style={{ width: '100%', marginTop: 14, justifyContent: 'center' }}>
            <Ic.Download style={{ width: 13, height: 13 }}/>Download audit log
          </button>
        </div>
      </div>
    </div>
  );
}

window.DashboardExtras = DashboardExtras;
