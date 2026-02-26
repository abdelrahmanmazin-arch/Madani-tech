import { useApp } from '../App';
import { BUILDINGS } from '../data/buildings';
import { SENSORS }   from '../data/sensors';

/* ─ Helpers ──────────────────────────────────────────────────────────── */
function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date();
  return Math.ceil(diff / 86400000);
}

function licenseStatus(expiry) {
  const d = daysUntil(expiry);
  if (d < 0)   return 'expired';
  if (d < 90)  return 'expiring';
  return 'valid';
}

function buildingStatus(b) {
  if (b.alerts > 0)     return 'alert';
  if (b.violations > 0) return 'warning';
  return 'compliant';
}

const allSensors = Object.values(SENSORS).flat();

const STATUS_CONFIG = {
  alert:     { color: '#dc2626', bg: '#fee2e2', label: { en: 'Alert',     ar: 'إنذار'    } },
  warning:   { color: '#d97706', bg: '#fef3c7', label: { en: 'Warning',   ar: 'تحذير'    } },
  compliant: { color: '#16a34a', bg: '#dcfce7', label: { en: 'Compliant', ar: 'ممتثل'    } },
};

/* ─ Stat Card ────────────────────────────────────────────────────────── */
function StatCard({ label, value, sub, color = 'var(--primary)', icon }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: '18px 20px',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 500 }}>{label}</span>
        {icon && (
          <span style={{
            width: 32, height: 32, borderRadius: 8,
            background: color + '18',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color,
          }}>
            {icon}
          </span>
        )}
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text3)' }}>{sub}</div>}
    </div>
  );
}

/* ─ Badge ────────────────────────────────────────────────────────────── */
function Badge({ label, color, bg }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600,
      color, background: bg,
      padding: '2px 8px', borderRadius: 20,
      display: 'inline-flex', alignItems: 'center',
    }}>
      {label}
    </span>
  );
}

/* ─ Section heading ──────────────────────────────────────────────────── */
function SectionHead({ title, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
      <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{title}</h2>
      {count !== undefined && (
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', background: 'var(--surface3)', borderRadius: 10, padding: '1px 7px' }}>
          {count}
        </span>
      )}
    </div>
  );
}

/* ─ Alert building row ───────────────────────────────────────────────── */
function AlertRow({ building, t, navigate }) {
  const st = buildingStatus(building);
  const cfg = STATUS_CONFIG[st];
  const daysToInspection = daysUntil(building.nextInspection);
  return (
    <div
      onClick={() => navigate('building-detail', building.id)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '13px 16px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        cursor: 'pointer',
        transition: 'box-shadow 0.15s',
        marginBottom: 8,
      }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%',
          background: cfg.color, flexShrink: 0,
        }} className={st === 'alert' ? 'animate-pulse-dot' : ''} />
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{t(building.name)}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>
            {t(building.type)} · {building.floors} {t({ en: 'floors', ar: 'طابق' })}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {building.alerts > 0 && (
          <span style={{ fontSize: 11, fontWeight: 600, color: '#dc2626', background: '#fee2e2', padding: '2px 8px', borderRadius: 20 }}>
            {building.alerts} {t({ en: 'alerts', ar: 'إنذار' })}
          </span>
        )}
        {building.violations > 0 && (
          <span style={{ fontSize: 11, fontWeight: 600, color: '#d97706', background: '#fef3c7', padding: '2px 8px', borderRadius: 20 }}>
            {building.violations} {t({ en: 'violations', ar: 'مخالفة' })}
          </span>
        )}
        <span style={{ fontSize: 11, color: 'var(--text3)' }}>
          {t({ en: 'Insp. in', ar: 'تفتيش خلال' })} {daysToInspection} {t({ en: 'd', ar: 'يوم' })}
        </span>
      </div>
    </div>
  );
}

/* ─ Dashboard page ───────────────────────────────────────────────────── */
export default function Dashboard() {
  const { t, navigate } = useApp();

  const totalAlerts     = BUILDINGS.reduce((s, b) => s + b.alerts, 0);
  const totalViolations = BUILDINGS.reduce((s, b) => s + b.violations, 0);
  const sensorAlerts    = allSensors.filter(s => s.status === 'alert').length;
  const sensorWarnings  = allSensors.filter(s => s.status === 'warning').length;
  const compliantCount  = BUILDINGS.filter(b => buildingStatus(b) === 'compliant').length;
  const complianceRate  = Math.round((compliantCount / BUILDINGS.length) * 100);
  const upcomingInsp    = BUILDINGS.filter(b => {
    const d = daysUntil(b.nextInspection);
    return d >= 0 && d <= 120;
  }).length;

  const alertBuildings  = BUILDINGS.filter(b => b.alerts > 0 || b.violations > 0);
  const expiringLicenses = BUILDINGS.filter(b => licenseStatus(b.licenseExpiry) !== 'valid');

  return (
    <div>
      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        <StatCard
          label={t({ en: 'Total Buildings', ar: 'إجمالي المباني' })}
          value={BUILDINGS.length}
          sub={t({ en: `${compliantCount} compliant`, ar: `${compliantCount} ممتثلة` })}
          color="var(--primary)"
          icon={<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 21h18M5 21V7l7-4 7 4v14"/></svg>}
        />
        <StatCard
          label={t({ en: 'Active Alerts', ar: 'الإنذارات النشطة' })}
          value={totalAlerts}
          sub={t({ en: `${totalViolations} violations`, ar: `${totalViolations} مخالفة` })}
          color="#dc2626"
          icon={<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>}
        />
        <StatCard
          label={t({ en: 'Compliance Rate', ar: 'معدل الامتثال' })}
          value={`${complianceRate}%`}
          sub={t({ en: `${BUILDINGS.length - compliantCount} need attention`, ar: `${BUILDINGS.length - compliantCount} تحتاج اهتماماً` })}
          color="#16a34a"
          icon={<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>}
        />
        <StatCard
          label={t({ en: 'Upcoming Inspections', ar: 'تفتيش قادم' })}
          value={upcomingInsp}
          sub={t({ en: 'Within 120 days', ar: 'خلال 120 يوماً' })}
          color="#d97706"
          icon={<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
        />
      </div>

      {/* Lower grid: alerts + sensor summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>

        {/* Alert buildings */}
        <div>
          <SectionHead
            title={t({ en: 'Buildings Requiring Attention', ar: 'مباني تحتاج اهتماماً' })}
            count={alertBuildings.length}
          />
          {alertBuildings.length === 0 ? (
            <div style={{ padding: '28px 20px', textAlign: 'center', color: 'var(--text3)', fontSize: 13, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10 }}>
              {t({ en: 'All buildings are compliant', ar: 'جميع المباني ممتثلة' })} ✓
            </div>
          ) : (
            alertBuildings.map(b => <AlertRow key={b.id} building={b} t={t} navigate={navigate} />)
          )}

          {/* All buildings quick view */}
          <div style={{ marginTop: 20 }}>
            <SectionHead
              title={t({ en: 'All Buildings', ar: 'جميع المباني' })}
              count={BUILDINGS.length}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {BUILDINGS.map(b => {
                const st = buildingStatus(b);
                const cfg = STATUS_CONFIG[st];
                return (
                  <div
                    key={b.id}
                    onClick={() => navigate('building-detail', b.id)}
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: '12px 14px',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', lineHeight: 1.35, flex: 1, paddingRight: 8 }}>
                        {t(b.name)}
                      </div>
                      <Badge label={t(cfg.label)} color={cfg.color} bg={cfg.bg} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                      {t(b.type)} · {b.floors}{t({ en: 'F', ar: 'ط' })} · {(b.area / 1000).toFixed(0)}k m²
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Sensor status */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 18px' }}>
            <SectionHead title={t({ en: 'Sensor Status', ar: 'حالة المستشعرات' })} count={allSensors.length} />
            {[
              { label: { en: 'Alert',   ar: 'إنذار'  }, count: sensorAlerts,   color: '#dc2626', bg: '#fee2e2' },
              { label: { en: 'Warning', ar: 'تحذير'  }, count: sensorWarnings, color: '#d97706', bg: '#fef3c7' },
              { label: { en: 'OK',      ar: 'سليم'   }, count: allSensors.length - sensorAlerts - sensorWarnings, color: '#16a34a', bg: '#dcfce7' },
            ].map(row => (
              <div key={row.color} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: row.color, display: 'inline-block' }} />
                  <span style={{ fontSize: 12, color: 'var(--text2)' }}>{t(row.label)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 80, height: 5, borderRadius: 3, background: 'var(--surface3)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(row.count / allSensors.length) * 100}%`, background: row.color, borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', minWidth: 20, textAlign: 'right' }}>{row.count}</span>
                </div>
              </div>
            ))}
          </div>

          {/* License expiry */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 18px' }}>
            <SectionHead title={t({ en: 'License Status', ar: 'حالة التراخيص' })} />
            {BUILDINGS.map(b => {
              const st = licenseStatus(b.licenseExpiry);
              const d  = daysUntil(b.licenseExpiry);
              const color = st === 'expired' ? '#dc2626' : st === 'expiring' ? '#d97706' : '#16a34a';
              const bg    = st === 'expired' ? '#fee2e2' : st === 'expiring' ? '#fef3c7' : '#dcfce7';
              return (
                <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 }}>
                  <div style={{ fontSize: 11, color: 'var(--text2)', flex: 1, paddingRight: 8, lineHeight: 1.4 }}>
                    {t(b.name)}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, color, background: bg, borderRadius: 10, padding: '2px 7px', flexShrink: 0 }}>
                    {st === 'expired'
                      ? t({ en: 'Expired', ar: 'منتهي' })
                      : st === 'expiring'
                      ? `${d}d`
                      : t({ en: 'Valid', ar: 'ساري' })}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Expiring licenses alert */}
          {expiringLicenses.length > 0 && (
            <div style={{ background: '#fff8ec', border: '1px solid #fde68a', borderRadius: 12, padding: '14px 16px' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#92400e', marginBottom: 4 }}>
                ⚠ {t({ en: 'License Action Required', ar: 'مطلوب إجراء بشأن التراخيص' })}
              </div>
              <div style={{ fontSize: 11, color: '#b45309' }}>
                {expiringLicenses.length} {t({ en: 'license(s) expiring or expired', ar: 'ترخيص/تراخيص منتهية أو قاربت على الانتهاء' })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
