/* global React */
// Shared primitives: icons (inline SVG), badges, energy chips
const { useState, useEffect, useRef } = React;

// ---------- Icons ----------
const Ic = {
  Bolt: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>,
  Flame: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.4 0 2.5-1.1 2.5-2.5 0-1-.7-1.6-1.6-2.6-1.4-1.6-2.4-3.5-1.6-6.4.7 1.5 2 2.7 4 4 1.7 1.1 3.7 3 3.7 5.5a7 7 0 1 1-14 0c0-1.6 1-3.4 2-4.4.5 1 1.4 1.4 2.5 1.4z"/></svg>,
  Drop: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22a7 7 0 0 0 7-7c0-3.5-2.5-6-7-13-4.5 7-7 9.5-7 13a7 7 0 0 0 7 7z"/></svg>,
  Snow: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M12 2v20M4 6l16 12M4 18 20 6M2 12h20"/></svg>,
  Sun: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>,
  Moon: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>,
  Bell: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9zM10 21a2 2 0 0 0 4 0"/></svg>,
  Cloud: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8 6 6 0 0 0-11.6 1.5A4 4 0 0 0 6.5 19h11z"/></svg>,
  Check: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  X: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="m18 6-12 12M6 6l12 12"/></svg>,
  ChevR: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="m9 6 6 6-6 6"/></svg>,
  ChevD: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="m6 9 6 6 6-6"/></svg>,
  Plus: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  Search: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  Filter: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M3 5h18l-7 9v6l-4-2v-4z"/></svg>,
  Up: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="m6 14 6-6 6 6"/></svg>,
  Down: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="m6 10 6 6 6-6"/></svg>,
  Upload: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>,
  Download: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>,
  Edit: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z"/></svg>,
  Trash: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/></svg>,
  More: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>,
  Settings: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>,
  User: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>,
  Users: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M16 21a6 6 0 0 0-12 0M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21a6 6 0 0 0-4-5.65M17 11a4 4 0 0 0 0-8"/></svg>,
  Building: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21V7l9-4 9 4v14M9 21V12h6v9M3 21h18"/></svg>,
  Map: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-7.5-7-13a7 7 0 1 1 14 0c0 5.5-7 13-7 13z"/><circle cx="12" cy="8" r="2.5"/></svg>,
  Menu: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M4 6h16M4 12h16M4 18h16"/></svg>,
  Alert: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/></svg>,
  Info: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>,
  Star: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" {...p}><path d="m12 2 3.1 6.3 7 1-5 4.9 1.2 6.9L12 18l-6.3 3.1L7 14.2l-5-4.9 7-1z"/></svg>,
  Eye: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>,
  Layers: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" {...p}><path d="m12 2 10 6-10 6L2 8z"/><path d="m2 17 10 6 10-6M2 12.5l10 6 10-6"/></svg>,
};

// ---------- Energy meta ----------
const ENERGY = {
  electricity:    { label: 'Electricity',     color: 'var(--energy-electricity)',     soft: 'var(--energy-electricity-soft)',     icon: Ic.Bolt },
  gas:            { label: 'Gas',             color: 'var(--energy-gas)',             soft: 'var(--energy-gas-soft)',             icon: Ic.Flame },
  water:          { label: 'Water',           color: 'var(--energy-water)',           soft: 'var(--energy-water-soft)',           icon: Ic.Drop },
  districtHeat:   { label: 'District Heating',color: 'var(--energy-district-heat)',   soft: 'var(--energy-district-heat-soft)',   icon: Ic.Sun },
  districtCool:   { label: 'District Cooling',color: 'var(--energy-district-cool)',   soft: 'var(--energy-district-cool-soft)',   icon: Ic.Snow },
  hotWater:       { label: 'Hot Water',       color: 'var(--energy-hot-water)',       soft: 'var(--energy-hot-water-soft)',       icon: Ic.Drop },
  heatingTotal:   { label: 'Heating (Total)', color: 'var(--energy-heating-total)',   soft: 'var(--energy-heating-total-soft)',   icon: Ic.Flame },
};

// ---------- Status pills ----------
const STATUS = {
  complete: { label: 'Complete', color: 'var(--status-success)', bg: 'var(--status-success-soft)', icon: Ic.Check },
  pending:  { label: 'Pending',  color: 'var(--status-warning)', bg: 'var(--status-warning-soft)', icon: Ic.Info },
  overdue:  { label: 'Overdue',  color: 'var(--status-danger)',  bg: 'var(--status-danger-soft)',  icon: Ic.Alert },
  missing:  { label: 'Missing data', color: '#C2410C',           bg: 'rgba(234,88,12,.12)',         icon: Ic.Alert },
  active:   { label: 'Active',   color: 'var(--status-success)', bg: 'var(--status-success-soft)', icon: Ic.Check },
  inactive: { label: 'Inactive', color: 'var(--status-neutral)', bg: 'var(--status-neutral-soft)', icon: Ic.X },
};

const StatusPill = ({ kind, label }) => {
  const s = STATUS[kind]; if (!s) return null;
  const Icon = s.icon;
  return (
    <span className="ems-pill" style={{ background: s.bg, color: s.color, borderColor: 'transparent' }}>
      <Icon style={{ width: 12, height: 12 }} />{label || s.label}
    </span>
  );
};

const EnergyDot = ({ kind, size = 8 }) => (
  <span style={{ width: size, height: size, borderRadius: '50%', background: ENERGY[kind].color, display: 'inline-block', flexShrink: 0 }} />
);

const EnergyChip = ({ kind, active, onClick, count, showIcon = true }) => {
  const e = ENERGY[kind]; const Icon = e.icon;
  return (
    <button
      onClick={onClick}
      className="ems-chip"
      data-active={active}
      style={ active ? { background: e.color, borderColor: e.color, color: 'white' } : { color: 'var(--fg-secondary)' }}
    >
      {showIcon && <Icon style={{ width: 13, height: 13, color: active ? 'white' : e.color }} />}
      <span>{e.label}</span>
      {count != null && <span style={{ opacity: .6, fontVariantNumeric: 'tabular-nums' }}>· {count}</span>}
    </button>
  );
};

// ---------- Country flag (placeholder) ----------
const Flag = ({ code, size = 16 }) => {
  const colors = { NL: ['#AE1C28','#FFFFFF','#21468B'], DK: ['#C8102E','#C8102E','#C8102E'], DE: ['#000','#DD0000','#FFCE00'], UK: ['#012169','#FFF','#C8102E'], FR: ['#0055A4','#FFF','#EF4135'], JP: ['#FFF','#FFF','#FFF'] };
  const c = colors[code] || ['#888','#aaa','#ccc'];
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', width: size * 1.5, height: size, borderRadius: 3, overflow: 'hidden', boxShadow: '0 0 0 1px rgba(0,0,0,.08)', flexShrink: 0 }}>
      <span style={{ flex: 1, background: c[0] }} /><span style={{ flex: 1, background: c[1] }} /><span style={{ flex: 1, background: c[2] }} />
    </span>
  );
};

// ---------- Mini chart placeholders (svg) ----------
const Sparkline = ({ color = 'var(--fg-secondary)', data, w = 80, h = 28, fill = false }) => {
  const pts = data || [10,14,11,18,15,22,17,24,21,28,24,32];
  const min = Math.min(...pts), max = Math.max(...pts);
  const xs = pts.map((v,i) => (i/(pts.length-1)) * w);
  const ys = pts.map(v => h - 4 - ((v-min)/(max-min||1)) * (h-8));
  const path = xs.map((x,i)=> `${i?'L':'M'}${x.toFixed(1)} ${ys[i].toFixed(1)}`).join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      {fill && <path d={`${path} L${w} ${h} L0 ${h} Z`} fill={color} opacity=".12" />}
      <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const BarSeries = ({ data, color = 'var(--accent)', w = 320, h = 100, soft = false }) => {
  const pts = data || [40,55,38,62,49,71,58,82,66,77,53,68];
  const max = Math.max(...pts);
  const bw = (w - (pts.length - 1) * 4) / pts.length;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: 'block' }}>
      {pts.map((v,i)=> {
        const bh = (v / max) * (h - 14);
        return <rect key={i} x={i*(bw+4)} y={h - bh - 2} width={bw} height={bh} rx="3" fill={color} opacity={soft ? .35 : 1} />;
      })}
    </svg>
  );
};

const LineChart = ({ series, w = 560, h = 180 }) => {
  const ss = series || [
    { color: 'var(--energy-electricity)', data: [22,28,26,32,38,42,48,52,46,40,34,30] },
    { color: 'var(--energy-gas)',         data: [48,46,40,30,18,12, 8,10,18,28,38,46] },
  ];
  const all = ss.flatMap(s => s.data);
  const min = Math.min(...all), max = Math.max(...all);
  const xs = (i,len) => (i/(len-1)) * (w - 32) + 16;
  const ys = (v) => h - 16 - ((v-min)/(max-min||1)) * (h - 32);
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: 'block' }}>
      {[0,1,2,3].map(i => (
        <line key={i} x1="16" x2={w-16} y1={16 + i*((h-32)/3)} y2={16 + i*((h-32)/3)} stroke="var(--border-soft)" strokeDasharray="2 4" />
      ))}
      {ss.map((s,si)=>{
        const path = s.data.map((v,i)=> `${i?'L':'M'}${xs(i,s.data.length).toFixed(1)} ${ys(v).toFixed(1)}`).join(' ');
        return <path key={si} d={path} fill="none" stroke={s.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </svg>
  );
};

const StackedBars = ({ w = 560, h = 180 }) => {
  const months = 12;
  const bw = (w - 32 - (months-1) * 6) / months;
  const layers = [
    { color: 'var(--energy-electricity)', vals: [40,48,42,38,30,28,32,36,42,46,52,55] },
    { color: 'var(--energy-gas)',         vals: [55,52,46,32,20,12, 8,10,18,30,42,50] },
    { color: 'var(--energy-water)',       vals: [12,14,12,11,15,18,20,22,18,15,13,12] },
  ];
  const totals = layers[0].vals.map((_,i)=> layers.reduce((s,l)=> s+l.vals[i], 0));
  const max = Math.max(...totals);
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: 'block' }}>
      {[0,1,2,3].map(i => (
        <line key={i} x1="16" x2={w-16} y1={16 + i*((h-32)/3)} y2={16 + i*((h-32)/3)} stroke="var(--border-soft)" strokeDasharray="2 4" />
      ))}
      {Array.from({length: months}).map((_, i) => {
        let yCursor = h - 16;
        return layers.map((l, li) => {
          const segH = (l.vals[i] / max) * (h - 32);
          const y = yCursor - segH;
          const r = li === layers.length - 1 ? 4 : 0;
          yCursor = y;
          return <rect key={li+'-'+i} x={16 + i*(bw+6)} y={y} width={bw} height={segH} fill={l.color} rx={r}/>;
        });
      })}
    </svg>
  );
};

// ---------- Avatar ----------
const Avatar = ({ name = 'JS', color = 'var(--accent)', size = 28 }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: size, height: size, borderRadius: '50%',
    background: 'var(--surface-muted)', color: 'var(--fg-secondary)',
    fontSize: 11, fontWeight: 600, letterSpacing: 0.02,
    border: '1px solid var(--border-soft)'
  }}>{name}</span>
);

// ---------- Toggle ----------
const Toggle = ({ on, onChange }) => (
  <button onClick={() => onChange?.(!on)} style={{
    width: 36, height: 22, borderRadius: 999, padding: 2,
    background: on ? 'var(--accent)' : 'var(--border-strong)',
    border: 'none', cursor: 'pointer', position: 'relative', transition: 'background .15s'
  }}>
    <span style={{
      display: 'block', width: 18, height: 18, borderRadius: '50%',
      background: 'white', transform: `translateX(${on ? 14 : 0}px)`,
      transition: 'transform .15s', boxShadow: '0 1px 2px rgba(0,0,0,.15)'
    }}/>
  </button>
);

Object.assign(window, { Ic, ENERGY, STATUS, StatusPill, EnergyDot, EnergyChip, Flag, Sparkline, BarSeries, LineChart, StackedBars, Avatar, Toggle });
