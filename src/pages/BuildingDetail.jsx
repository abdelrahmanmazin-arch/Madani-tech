import { useApp } from '../App';
import { BUILDINGS } from '../data/buildings';
import { SENSORS }   from '../data/sensors';

/* ─ Helpers ──────────────────────────────────────────────────────────── */
function daysUntil(dateStr) {
  return Math.ceil((new Date(dateStr) - new Date()) / 86400000);
}

const SENSOR_ICONS = {
  Smoke:     '🌫️',
  Heat:      '🌡️',
  CO2:       '💨',
  Gas:       '⚠️',
  Sprinkler: '💧',
};

const SENSOR_STATUS = {
  alert:   { color: '#dc2626', bg: '#fee2e2', label: { en: 'Alert',   ar: 'إنذار'  } },
  warning: { color: '#d97706', bg: '#fef3c7', label: { en: 'Warning', ar: 'تحذير'  } },
  ok:      { color: '#16a34a', bg: '#dcfce7', label: { en: 'OK',      ar: 'سليم'   } },
};

/* ─ Info pill ────────────────────────────────────────────────────────── */
function InfoPill({ label, value, highlight }) {
  return (
    <div style={{
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '12px 16px',
    }}>
      <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: highlight || 'var(--text)', lineHeight: 1.3 }}>
        {value}
      </div>
    </div>
  );
}

/* ─ Sensor card ──────────────────────────────────────────────────────── */
function SensorCard({ sensor, t }) {
  const st  = SENSOR_STATUS[sensor.status];
  const isAlert = sensor.status === 'alert';

  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${isAlert ? st.color + '50' : 'var(--border)'}`,
      borderRadius: 10,
      padding: '14px 16px',
      boxShadow: isAlert ? `0 0 0 2px ${st.color}20` : 'none',
      transition: 'box-shadow 0.15s',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 34, height: 34, borderRadius: 8,
            background: st.bg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>
            {SENSOR_ICONS[sensor.type] || '📡'}
          </span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{sensor.type}</div>
            <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono, monospace)' }}>{sensor.id}</div>
          </div>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 700,
          color: st.color, background: st.bg,
          padding: '3px 8px', borderRadius: 20,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          {isAlert && <span className="animate-pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: st.color, display: 'inline-block' }} />}
          {t(st.label)}
        </span>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px' }}>
        {[
          {
            label: { en: 'Battery', ar: 'البطارية' },
            value: `${sensor.battery}%`,
            color: sensor.battery < 30 ? '#dc2626' : sensor.battery < 60 ? '#d97706' : '#16a34a',
          },
          {
            label: { en: 'Signal',  ar: 'الإشارة' },
            value: `${sensor.signal}%`,
            color: sensor.signal < 50 ? '#dc2626' : sensor.signal < 70 ? '#d97706' : '#16a34a',
          },
        ].map(m => (
          <div key={m.label.en}>
            <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 3, fontWeight: 500 }}>
              {t(m.label)}
            </div>
            <div style={{ height: 5, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden', marginBottom: 3 }}>
              <div style={{ height: '100%', width: m.value, background: m.color, borderRadius: 3, transition: 'width 0.3s' }} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Last ping */}
      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 10, color: 'var(--text3)' }}>
        {t({ en: 'Last ping', ar: 'آخر إشارة' })}: <span style={{ fontWeight: 600 }}>{sensor.lastPing}</span>
      </div>
    </div>
  );
}

/* ─ Timeline item ────────────────────────────────────────────────────── */
function TimelineItem({ label, date, isNext, t }) {
  const d   = daysUntil(date);
  const past = d < 0;
  const near = !past && d < 60;
  const color = past ? '#9ca3af' : near ? '#d97706' : 'var(--primary)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        <div style={{
          width: 12, height: 12, borderRadius: '50%',
          border: `2px solid ${color}`,
          background: past ? color : isNext ? color : 'var(--surface)',
        }} />
      </div>
      <div style={{ paddingBottom: 16 }}>
        <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginTop: 1 }}>
          {new Date(date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
        </div>
        {isNext && !past && (
          <div style={{ fontSize: 11, color: near ? '#d97706' : 'var(--text3)', marginTop: 1 }}>
            {near ? `⚠ ` : ''}{t({ en: 'In', ar: 'خلال' })} {d} {t({ en: 'days', ar: 'يوم' })}
          </div>
        )}
        {past && (
          <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 1 }}>
            {t({ en: 'Completed', ar: 'مكتمل' })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─ BuildingDetail page ──────────────────────────────────────────────── */
export default function BuildingDetail() {
  const { t, navigate, buildingId, lang } = useApp();
  const isRTL = lang === 'ar';

  const building = BUILDINGS.find(b => b.id === buildingId) || BUILDINGS[0];
  const sensors  = SENSORS[building.id] || [];

  const alertCount   = sensors.filter(s => s.status === 'alert').length;
  const warningCount = sensors.filter(s => s.status === 'warning').length;
  const okCount      = sensors.filter(s => s.status === 'ok').length;

  const licDays = daysUntil(building.licenseExpiry);
  const licColor = licDays < 0 ? '#dc2626' : licDays < 90 ? '#d97706' : '#16a34a';

  return (
    <div>
      {/* Back button */}
      <button
        onClick={() => navigate('buildings')}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontSize: 12, color: 'var(--text2)', background: 'none', border: 'none',
          cursor: 'pointer', padding: '0 0 16px', fontWeight: 500,
        }}
      >
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ transform: isRTL ? 'rotate(180deg)' : 'none' }}>
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        {t({ en: 'Back to Buildings', ar: 'العودة إلى المباني' })}
      </button>

      {/* Building header */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '22px 24px',
        marginBottom: 20,
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)', lineHeight: 1.2 }}>
              {t(building.name)}
            </h1>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
              {t(building.address)}
            </div>
          </div>
          <div style={{ textAlign: isRTL ? 'left' : 'right' }}>
            <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 4 }}>
              {t({ en: 'License', ar: 'الترخيص' })}
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--text2)', fontWeight: 600 }}>
              {building.license}
            </div>
            <div style={{ fontSize: 11, color: licColor, fontWeight: 600, marginTop: 2 }}>
              {licDays < 0
                ? t({ en: 'Expired', ar: 'منتهي' })
                : `${t({ en: 'Expires in', ar: 'ينتهي خلال' })} ${licDays} ${t({ en: 'days', ar: 'يوم' })}`}
            </div>
          </div>
        </div>

        {/* Info pills */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          <InfoPill label={t({ en: 'Type', ar: 'النوع' })} value={t(building.type)} />
          <InfoPill label={t({ en: 'Floors', ar: 'الطوابق' })} value={building.floors} />
          <InfoPill label={t({ en: 'Area', ar: 'المساحة' })} value={`${(building.area / 1000).toFixed(0)},000 m²`} />
          <InfoPill label={t({ en: 'Built', ar: 'سنة الإنشاء' })} value={building.year} />
        </div>

        {/* Alert badges */}
        {(building.alerts > 0 || building.violations > 0) && (
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            {building.alerts > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 8, padding: '7px 12px' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#dc2626', display: 'inline-block' }} className="animate-pulse-dot" />
                <span style={{ fontSize: 12, fontWeight: 600, color: '#dc2626' }}>
                  {building.alerts} {t({ en: 'Active Alerts', ar: 'إنذار نشط' })}
                </span>
              </div>
            )}
            {building.violations > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fef3c7', border: '1px solid #fde68a', borderRadius: 8, padding: '7px 12px' }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#d97706' }}>
                  ⚠ {building.violations} {t({ en: 'Violations', ar: 'مخالفة' })}
                </span>
              </div>
            )}
            {building.inspFail > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 8, padding: '7px 12px' }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#b91c1c' }}>
                  ✗ {building.inspFail} {t({ en: 'Inspection Failure', ar: 'فشل تفتيش' })}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, alignItems: 'start' }}>

        {/* Sensors */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>
              {t({ en: 'Sensor Network', ar: 'شبكة المستشعرات' })}
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              {alertCount > 0 && (
                <span style={{ fontSize: 11, fontWeight: 600, color: '#dc2626', background: '#fee2e2', padding: '2px 9px', borderRadius: 20 }}>
                  {alertCount} {t({ en: 'alert', ar: 'إنذار' })}
                </span>
              )}
              {warningCount > 0 && (
                <span style={{ fontSize: 11, fontWeight: 600, color: '#d97706', background: '#fef3c7', padding: '2px 9px', borderRadius: 20 }}>
                  {warningCount} {t({ en: 'warning', ar: 'تحذير' })}
                </span>
              )}
              <span style={{ fontSize: 11, fontWeight: 600, color: '#16a34a', background: '#dcfce7', padding: '2px 9px', borderRadius: 20 }}>
                {okCount} {t({ en: 'ok', ar: 'سليم' })}
              </span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {sensors
              .sort((a, b) => ({ alert: 0, warning: 1, ok: 2 }[a.status] - { alert: 0, warning: 1, ok: 2 }[b.status]))
              .map(s => <SensorCard key={s.id} sensor={s} t={t} />)
            }
          </div>
          {sensors.length === 0 && (
            <div style={{ padding: '32px', textAlign: 'center', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--text3)', fontSize: 13 }}>
              {t({ en: 'No sensors registered', ar: 'لا توجد مستشعرات مسجلة' })}
            </div>
          )}
        </div>

        {/* Right: inspection timeline + license */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Inspection timeline */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 18 }}>
              {t({ en: 'Inspection Timeline', ar: 'جدول التفتيش' })}
            </h3>
            <div style={{ position: 'relative', paddingLeft: isRTL ? 0 : 20, paddingRight: isRTL ? 20 : 0 }}>
              <div style={{
                position: 'absolute', top: 6, bottom: 6,
                [isRTL ? 'right' : 'left']: 5,
                width: 2,
                background: 'var(--border)',
                borderRadius: 1,
              }} />
              <TimelineItem
                label={t({ en: 'Last Inspection', ar: 'آخر تفتيش' })}
                date={building.lastInspection}
                isNext={false}
                t={t}
              />
              <TimelineItem
                label={t({ en: 'Next Inspection', ar: 'التفتيش القادم' })}
                date={building.nextInspection}
                isNext={true}
                t={t}
              />
            </div>
          </div>

          {/* License details */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 14 }}>
              {t({ en: 'License Details', ar: 'تفاصيل الترخيص' })}
            </h3>
            {[
              { label: { en: 'License No.', ar: 'رقم الترخيص' }, value: building.license, mono: true },
              { label: { en: 'Expiry Date', ar: 'تاريخ الانتهاء' }, value: new Date(building.licenseExpiry).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }), color: licColor },
              { label: { en: 'Status', ar: 'الحالة' }, value: licDays < 0 ? t({ en: 'Expired', ar: 'منتهي' }) : licDays < 90 ? t({ en: 'Expiring Soon', ar: 'ينتهي قريباً' }) : t({ en: 'Valid', ar: 'ساري' }), color: licColor },
            ].map(row => (
              <div key={row.label.en} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: 3 }}>
                  {t(row.label)}
                </div>
                <div style={{
                  fontSize: 12, fontWeight: 600,
                  color: row.color || 'var(--text)',
                  fontFamily: row.mono ? 'JetBrains Mono, monospace' : 'inherit',
                }}>
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          {/* Civil Defense info */}
          <div style={{ background: 'var(--primary-light)', border: '1px solid var(--primary)', borderRadius: 12, padding: '14px 16px', opacity: 0.85 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {t({ en: 'Civil Defense Linked', ar: 'مرتبط بالدفاع المدني' })}
            </div>
            <div style={{ fontSize: 11, color: 'var(--primary-dark)', lineHeight: 1.5 }}>
              {t({ en: 'This building is integrated with the Civil Defense API via the Saqr platform.', ar: 'هذا المبنى مرتبط بواجهة برمجة الدفاع المدني عبر منظومة صقر.' })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
