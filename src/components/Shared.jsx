// ─ Shared UI primitives used by Insurance + Civil Defense portals ─────────

/* ── Sparkline ─────────────────────────────────────────────────────────── */
export function Sparkline({ data = [], color = '#2563eb', width = 80, height = 32 }) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const rng = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - 4 - ((v - min) / rng) * (height - 8);
    return `${x},${y}`;
  }).join(' ');
  const fill = `0,${height} ${pts} ${width},${height}`;
  const uid = `sp${Math.random().toString(36).slice(2, 7)}`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points={fill} fill={`url(#${uid})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── StatCard ──────────────────────────────────────────────────────────── */
export function StatCard({ label, value, sub, color = 'var(--primary)', spark, pulse }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 12, padding: '16px 20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.07)',
      display: 'flex', flexDirection: 'column', gap: 4,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
          letterSpacing: '0.08em', color: 'var(--text3)' }}>
          {label}
        </span>
        {spark && <Sparkline data={spark} color={color} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {pulse && (
          <span className="animate-pulse-dot" style={{
            width: 8, height: 8, borderRadius: '50%',
            background: color, display: 'inline-block', flexShrink: 0,
          }} />
        )}
        <span style={{
          fontSize: 26, fontWeight: 700, color,
          fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.1,
        }}>
          {value}
        </span>
      </div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text3)' }}>{sub}</div>}
    </div>
  );
}

/* ── RiskGauge ─────────────────────────────────────────────────────────── */
// Half-circle gauge using strokeDasharray — no largeArc flag.
export function RiskGauge({ score = 0, size = 110 }) {
  const cx  = size / 2;
  const cy  = size / 2;
  const r   = size * 0.38;
  const sw  = size * 0.09;
  const halfCirc = Math.PI * r;
  const filled   = (Math.max(0, Math.min(score, 100)) / 100) * halfCirc;
  const color = score >= 70 ? '#dc2626' : score >= 50 ? '#d97706' : '#16a34a';
  const pathD = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const svgH  = cy + 22;
  return (
    <svg width={size} height={svgH} viewBox={`0 0 ${size} ${svgH}`} style={{ overflow: 'visible' }}>
      <path d={pathD} fill="none" stroke="var(--surface3)" strokeWidth={sw} strokeLinecap="round" />
      {score > 0 && (
        <path d={pathD} fill="none" stroke={color} strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${halfCirc + 10}`} />
      )}
      <text x={cx} y={cy + 2} textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: size * 0.2, fontWeight: 700, fill: color,
          fontFamily: 'JetBrains Mono, monospace' }}>
        {score}
      </text>
      <text x={cx} y={cy + 16} textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: size * 0.09, fill: 'var(--text3)', fontFamily: 'inherit' }}>
        /100
      </text>
    </svg>
  );
}

/* ── Tabs ──────────────────────────────────────────────────────────────── */
export function Tabs({ tabs, active, onChange, accent = 'var(--primary)' }) {
  return (
    <div style={{
      display: 'flex', borderBottom: '1px solid var(--border)',
      marginBottom: 18, gap: 2,
    }}>
      {tabs.map(tab => {
        const isActive = active === tab.id;
        return (
          <button key={tab.id} onClick={() => onChange(tab.id)} style={{
            padding: '9px 16px', fontSize: 12, fontWeight: isActive ? 700 : 400,
            color: isActive ? accent : 'var(--text3)',
            background: 'none', border: 'none', cursor: 'pointer',
            borderBottom: isActive ? `2px solid ${accent}` : '2px solid transparent',
            marginBottom: -1, transition: 'color 0.12s, border-color 0.12s',
          }}>
            {tab.label}
            {tab.badge !== undefined && (
              <span style={{
                marginLeft: 6, fontSize: 10, fontWeight: 700,
                background: isActive ? accent + '20' : 'var(--surface3)',
                color: isActive ? accent : 'var(--text3)',
                borderRadius: 10, padding: '1px 6px',
              }}>{tab.badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Badge ─────────────────────────────────────────────────────────────── */
const BADGE_MAP = {
  red:    { color: '#991B1B', bg: '#FEE2E2' },
  amber:  { color: '#92400E', bg: '#FEF3C7' },
  yellow: { color: '#92400E', bg: '#FEF3C7' },
  green:  { color: '#166534', bg: '#DCFCE7' },
  blue:   { color: '#1E40AF', bg: '#DBEAFE' },
  purple: { color: '#5B21B6', bg: '#EDE9FE' },
  violet: { color: '#5B21B6', bg: '#EDE9FE' },
  gray:   { color: '#374151', bg: '#F3F4F6' },
  cyan:   { color: '#155E75', bg: '#CFFAFE' },
};

export function Badge({ label, variant = 'gray', dot, pulse }) {
  const { color, bg } = BADGE_MAP[variant] || BADGE_MAP.gray;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      fontSize: 10, fontWeight: 700,
      color, background: bg,
      padding: '2px 8px', borderRadius: 20,
      whiteSpace: 'nowrap',
    }}>
      {(dot || pulse) && (
        <span className={pulse ? 'animate-pulse-dot' : ''} style={{
          width: 5, height: 5, borderRadius: '50%',
          background: color, display: 'inline-block', flexShrink: 0,
        }} />
      )}
      {label}
    </span>
  );
}

/* ── ProgressBar ───────────────────────────────────────────────────────── */
export function ProgressBar({ value, max = 100, color = 'var(--primary)', height = 6 }) {
  const pct = Math.max(0, Math.min((value / max) * 100, 100));
  return (
    <div style={{ height, background: 'var(--surface3)', borderRadius: height / 2, overflow: 'hidden', flex: 1 }}>
      <div style={{ height: '100%', width: `${pct}%`, background: color,
        borderRadius: height / 2, transition: 'width 0.3s' }} />
    </div>
  );
}

/* ── SectionHead ───────────────────────────────────────────────────────── */
export function SectionHead({ title, count, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{title}</h2>
        {count !== undefined && (
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)',
            background: 'var(--surface3)', borderRadius: 10, padding: '1px 7px' }}>
            {count}
          </span>
        )}
      </div>
      {action}
    </div>
  );
}

/* ── KPI Grid ──────────────────────────────────────────────────────────── */
export function KPIGrid({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
      {children}
    </div>
  );
}

/* ── Table wrapper ─────────────────────────────────────────────────────── */
export function Table({ head, rows, onRow }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border)' }}>
            {head.map((h, i) => (
              <th key={i} style={{
                padding: '8px 12px', textAlign: 'left',
                fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: 'var(--text3)',
                whiteSpace: 'nowrap',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} onClick={onRow ? () => onRow(row, i) : undefined}
              style={{
                borderBottom: '1px solid var(--border)',
                cursor: onRow ? 'pointer' : 'default',
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => { if (onRow) e.currentTarget.style.background = 'var(--surface2)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              {row.map((cell, j) => (
                <td key={j} style={{ padding: '10px 12px', color: 'var(--text)', verticalAlign: 'middle' }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Color helpers ─────────────────────────────────────────────────────── */
export function riskColor(score) {
  return score >= 70 ? '#dc2626' : score >= 50 ? '#d97706' : '#16a34a';
}
export function riskVariant(score) {
  return score >= 70 ? 'red' : score >= 50 ? 'amber' : 'green';
}
export function fmtSAR(n, decimals = 0) {
  if (n >= 1_000_000_000) return `SAR ${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000)     return `SAR ${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return `SAR ${(n / 1_000).toFixed(0)}K`;
  return `SAR ${n.toFixed(decimals)}`;
}

/* ── Portal Shell ──────────────────────────────────────────────────────── */
// Shared layout shell used by Insurance and CD portals
export function PortalShell({ nav, portalLabel, accent, children, topRight, isRTL, setPortal }) {
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {/* Sidebar */}
      <aside style={{
        width: 224, flexShrink: 0,
        background: 'var(--surface)',
        borderRight: isRTL ? 'none' : '1px solid var(--border)',
        borderLeft:  isRTL ? '1px solid var(--border)' : 'none',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Logo */}
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 7,
              background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>Madani Tech</div>
              <div style={{ fontSize: 10, color: accent, fontWeight: 600, marginTop: 1 }}>{portalLabel}</div>
            </div>
          </div>
          {/* Portal switcher */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              { id: 'commercial',  label: 'Commercial',   c: '#1b4f72' },
              { id: 'insurance',   label: 'Insurance',    c: '#0F1F3D' },
              { id: 'cd',          label: 'Civil Defense', c: '#991B1B' },
            ].map(p => (
              <button key={p.id} onClick={() => setPortal(p.id)} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '4px 8px', borderRadius: 6, border: 'none',
                background: 'transparent', cursor: 'pointer',
                fontSize: 11, fontWeight: 500,
                color: p.c === accent ? accent : 'var(--text3)',
                textAlign: isRTL ? 'right' : 'left',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: p.c, flexShrink: 0 }} />
                {p.label}
              </button>
            ))}
          </div>
        </div>
        {/* Nav */}
        <nav style={{ flex: 1, padding: '10px 10px 0', overflowY: 'auto' }}>
          {nav}
        </nav>
      </aside>
      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'var(--bg)' }}>
        <header style={{
          background: 'var(--surface)', borderBottom: '1px solid var(--border)',
          padding: '0 24px', height: 52,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0, boxShadow: 'var(--shadow-sm)',
        }}>
          {topRight}
        </header>
        <main style={{ flex: 1, overflow: 'auto', padding: 24 }} className="animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
