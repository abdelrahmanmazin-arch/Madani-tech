import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { DRONES, THERMAL_ALERTS } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge } from '../components/Shared';

const ACCENT = '#6D28D9';

const DR_VAR  = { airborne: 'green', charging: 'amber', standby: 'gray' };
const DR_LABEL= { airborne: { en: 'Airborne', ar: 'في الجو' }, charging: { en: 'Charging', ar: 'يشحن' }, standby: { en: 'Standby', ar: 'جاهز' } };
const SEV_VAR = { critical: 'red', high: 'amber', medium: 'blue', low: 'gray' };
const SEV_L   = { critical: { en: 'Critical', ar: 'حرج' }, high: { en: 'High', ar: 'مرتفع' }, medium: { en: 'Medium', ar: 'متوسط' }, low: { en: 'Low', ar: 'منخفض' } };

function battColor(b) { return b < 20 ? '#dc2626' : b < 50 ? '#d97706' : '#16a34a'; }

/* ── SVG map placeholder ────────────────────────────────────────────── */
function MapPlaceholder({ filter, t }) {
  const points = [
    { id: 'DR-01', x: 180, y: 140, type: 'drone', color: '#16a34a' },
    { id: 'DR-02', x: 320, y: 90,  type: 'drone', color: '#16a34a' },
    { id: 'DR-05', x: 260, y: 220, type: 'drone', color: '#16a34a' },
    { id: 'TA-001', x: 130, y: 175, type: 'thermal', color: '#dc2626' },
    { id: 'TA-002', x: 290, y: 130, type: 'thermal', color: '#dc2626' },
    { id: 'INC',    x: 295, y: 130, type: 'incident', color: '#d97706' },
  ].filter(p => filter === 'all' || p.type === filter);

  return (
    <div style={{ background: '#EEF2FF', borderRadius: 12, border: '1px solid #C7D2FE',
      overflow: 'hidden', position: 'relative' }}>
      <svg width="100%" viewBox="0 0 460 310" style={{ display: 'block' }}>
        {/* Grid lines */}
        {[80, 160, 240, 320].map(x => (
          <line key={x} x1={x} y1={0} x2={x} y2={310} stroke="#C7D2FE" strokeWidth="0.5" />
        ))}
        {[78, 155, 232].map(y => (
          <line key={y} x1={0} y1={y} x2={460} y2={y} stroke="#C7D2FE" strokeWidth="0.5" />
        ))}
        {/* Coverage circles */}
        {points.filter(p => p.type === 'drone').map(p => (
          <circle key={p.id + '_cov'} cx={p.x} cy={p.y} r="70"
            fill={p.color + '12'} stroke={p.color + '40'} strokeWidth="1" />
        ))}
        {/* Points */}
        {points.map(p => (
          <g key={p.id}>
            <circle cx={p.x} cy={p.y} r={p.type === 'thermal' ? 8 : 6}
              fill={p.color} fillOpacity="0.9" />
            <circle cx={p.x} cy={p.y} r={p.type === 'thermal' ? 12 : 10}
              fill="none" stroke={p.color} strokeWidth="1" strokeOpacity="0.4" />
            <text x={p.x + 14} y={p.y + 4} fontSize="9" fill="#374151" fontWeight="600">{p.id}</text>
          </g>
        ))}
        {/* Legend label */}
        <text x={10} y={20} fontSize="9" fill="#6B7280" fontWeight="600">
          {t({ en: 'COVERAGE MAP', ar: 'خريطة التغطية' })}
        </text>
      </svg>
    </div>
  );
}

export default function Surveillance() {
  const { t } = useCD();
  const [drones, setDrones] = useState(DRONES);
  const [mapFilter, setMapFilter] = useState('all');

  const airborne = drones.filter(d => d.status === 'airborne').length;
  const thermalCount = THERMAL_ALERTS.filter(a => a.sev === 'critical' || a.sev === 'high').length;
  const coveredBuildings = 4;
  const totalBuildings   = 6;
  const coverage = Math.round((coveredBuildings / totalBuildings) * 100);

  const launch = (id) => setDrones(prev =>
    prev.map(d => d.id === id ? { ...d, status: 'airborne' } : d)
  );

  const MAP_FILTERS = [
    { id: 'all',     label: { en: 'All',     ar: 'الكل'   } },
    { id: 'drone',   label: { en: 'Drones',  ar: 'الدرونز' } },
    { id: 'thermal', label: { en: 'Thermal', ar: 'حراري'   } },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Proactive Surveillance', ar: 'المراقبة الوقائية' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'Drone fleet, thermal alerts, and coverage overview.', ar: 'أسطول الدرونز والتنبيهات الحرارية ونظرة عامة على التغطية.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Drones Airborne', ar: 'الدرونز في الجو' })}
          value={airborne} color={ACCENT} />
        <StatCard label={t({ en: 'Camera Coverage', ar: 'تغطية الكاميرات' })}
          value={`${coverage}%`} sub={t({ en: `${coveredBuildings}/${totalBuildings} buildings`, ar: `${coveredBuildings}/${totalBuildings} مبانٍ` })} color="#2563eb" />
        <StatCard label={t({ en: 'Thermal Alerts', ar: 'تنبيهات حرارية' })}
          value={THERMAL_ALERTS.length} sub={t({ en: `${thermalCount} high severity`, ar: `${thermalCount} شدة عالية` })} color="#dc2626" />
        <StatCard label={t({ en: 'Coverage Area', ar: 'منطقة التغطية' })}
          value="24 km²" sub={t({ en: 'Under active surveillance', ar: 'تحت مراقبة نشطة' })} color="#d97706" />
      </KPIGrid>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'start' }}>

        {/* Left: map + drone fleet */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Map filter + map */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
                {t({ en: 'Coverage Map', ar: 'خريطة التغطية' })}
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {MAP_FILTERS.map(f => (
                  <button key={f.id} onClick={() => setMapFilter(f.id)} style={{
                    padding: '4px 10px', borderRadius: 5, border: 'none',
                    background: mapFilter === f.id ? ACCENT : 'var(--surface2)',
                    color: mapFilter === f.id ? '#fff' : 'var(--text3)',
                    fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                    {t(f.label)}
                  </button>
                ))}
              </div>
            </div>
            <MapPlaceholder filter={mapFilter} t={t} />
          </div>

          {/* Drone fleet */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)',
              fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
              {t({ en: 'Drone Fleet', ar: 'أسطول الدرونز' })} ({drones.length})
            </div>
            {drones.map(d => (
              <div key={d.id} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                      fontSize: 12, color: ACCENT }}>{d.id}</span>
                    <Badge label={t(DR_LABEL[d.status])} variant={DR_VAR[d.status]} />
                    {d.thermal && (
                      <Badge label={t({ en: 'Thermal', ar: 'حراري' })} variant="red" />
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 6 }}>
                    {t(d.area)} {d.status === 'airborne' ? `· ${d.altitude}m` : ''}
                  </div>
                  {/* Battery bar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ flex: 1, height: 4, background: 'var(--surface3)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${d.battery}%`,
                        background: battColor(d.battery), borderRadius: 2 }} />
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                      fontWeight: 700, color: battColor(d.battery), flexShrink: 0 }}>{d.battery}%</span>
                  </div>
                </div>
                {d.status === 'airborne' && (
                  <button style={{ padding: '5px 12px', borderRadius: 7, border: `1px solid ${ACCENT}`,
                    background: ACCENT + '15', color: ACCENT, fontSize: 11, fontWeight: 600, cursor: 'pointer', flexShrink: 0 }}>
                    {t({ en: 'Live Feed', ar: 'بث مباشر' })}
                  </button>
                )}
                {d.status === 'standby' && (
                  <button onClick={() => launch(d.id)} style={{ padding: '5px 12px', borderRadius: 7,
                    border: 'none', background: ACCENT, color: '#fff',
                    fontSize: 11, fontWeight: 600, cursor: 'pointer', flexShrink: 0 }}>
                    {t({ en: 'Launch', ar: 'إطلاق' })}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: thermal alerts */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)',
            fontSize: 13, fontWeight: 700, color: 'var(--text)', display: 'flex',
            alignItems: 'center', gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#dc2626',
              display: 'inline-block' }} className="animate-pulse-dot" />
            {t({ en: 'Thermal Alerts', ar: 'التنبيهات الحرارية' })}
          </div>
          {THERMAL_ALERTS.map(a => (
            <div key={a.id} style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                      fontWeight: 700, color: 'var(--text3)' }}>{a.id}</span>
                    <Badge label={t(SEV_L[a.sev])} variant={SEV_VAR[a.sev]} />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{t(a.type)}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t(a.bldg)} · {a.time}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22,
                    fontWeight: 800, color: '#dc2626' }}>{a.temp}</div>
                </div>
              </div>
              <button style={{ width: '100%', padding: '6px', borderRadius: 7,
                border: '1px solid #dc2626', background: '#fee2e2',
                color: '#991B1B', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                {t({ en: 'Dispatch Team', ar: 'إرسال فريق' })}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
