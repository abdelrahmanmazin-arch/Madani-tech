import { useState } from 'react';
import { useApp } from '../App';
import { BUILDINGS } from '../data/buildings';

/* ─ Helpers ──────────────────────────────────────────────────────────── */
function daysUntil(dateStr) {
  return Math.ceil((new Date(dateStr) - new Date()) / 86400000);
}

function buildingStatus(b) {
  if (b.alerts > 0)     return 'alert';
  if (b.violations > 0) return 'warning';
  return 'compliant';
}

function licenseStatus(expiry) {
  const d = daysUntil(expiry);
  if (d < 0)  return 'expired';
  if (d < 90) return 'expiring';
  return 'valid';
}

const STATUS_CFG = {
  alert:     { color: '#dc2626', bg: '#fee2e2' },
  warning:   { color: '#d97706', bg: '#fef3c7' },
  compliant: { color: '#16a34a', bg: '#dcfce7' },
};
const LICENSE_CFG = {
  expired:  { color: '#dc2626', bg: '#fee2e2' },
  expiring: { color: '#d97706', bg: '#fef3c7' },
  valid:    { color: '#16a34a', bg: '#dcfce7' },
};

function Badge({ label, color, bg, dot }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600,
      color, background: bg,
      padding: '3px 9px', borderRadius: 20,
      display: 'inline-flex', alignItems: 'center', gap: 5,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, display: 'inline-block' }} />}
      {label}
    </span>
  );
}

/* ─ Filter bar ───────────────────────────────────────────────────────── */
function FilterBar({ search, setSearch, filter, setFilter, t, isRTL }) {
  const filters = [
    { id: 'all',       label: { en: 'All',       ar: 'الكل'    } },
    { id: 'alert',     label: { en: 'Alert',     ar: 'إنذار'   } },
    { id: 'warning',   label: { en: 'Warning',   ar: 'تحذير'   } },
    { id: 'compliant', label: { en: 'Compliant', ar: 'ممتثل'   } },
  ];

  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="var(--text3)" strokeWidth="2"
          style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', [isRTL ? 'right' : 'left']: 10, pointerEvents: 'none' }}>
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder={t({ en: 'Search buildings…', ar: 'ابحث عن مبنى…' })}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: isRTL ? '8px 34px 8px 12px' : '8px 12px 8px 34px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            fontSize: 13,
            color: 'var(--text)',
            outline: 'none',
          }}
        />
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '6px 14px',
              borderRadius: 7,
              border: '1px solid',
              borderColor: filter === f.id ? 'var(--primary)' : 'var(--border)',
              background: filter === f.id ? 'var(--primary-light)' : 'var(--surface)',
              color: filter === f.id ? 'var(--primary)' : 'var(--text2)',
              fontSize: 12,
              fontWeight: filter === f.id ? 600 : 400,
              cursor: 'pointer',
              transition: 'all 0.12s',
            }}
          >
            {t(f.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─ Building card ────────────────────────────────────────────────────── */
function BuildingCard({ building, t, navigate, isRTL }) {
  const st  = buildingStatus(building);
  const cfg = STATUS_CFG[st];
  const lc  = licenseStatus(building.licenseExpiry);
  const lcfg = LICENSE_CFG[lc];
  const daysToInsp = daysUntil(building.nextInspection);

  return (
    <div
      onClick={() => navigate('building-detail', building.id)}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '18px 20px',
        cursor: 'pointer',
        transition: 'box-shadow 0.15s, border-color 0.15s',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.borderColor = 'var(--border-strong)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3 }}>
            {t(building.name)}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>
            {t(building.address)}
          </div>
        </div>
        <Badge label={t({ alert: { en: 'Alert', ar: 'إنذار' }, warning: { en: 'Warning', ar: 'تحذير' }, compliant: { en: 'OK', ar: 'ممتثل' } }[st])} color={cfg.color} bg={cfg.bg} dot />
      </div>

      {/* Details grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
        {[
          { label: { en: 'Type',    ar: 'النوع'      }, value: t(building.type) },
          { label: { en: 'Floors',  ar: 'الطوابق'    }, value: building.floors },
          { label: { en: 'Area',    ar: 'المساحة'    }, value: `${(building.area / 1000).toFixed(0)}k m²` },
          { label: { en: 'Year',    ar: 'سنة الإنشاء' }, value: building.year },
        ].map(row => (
          <div key={row.label.en}>
            <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {t(row.label)}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginTop: 2 }}>
              {row.value}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500 }}>
            {t({ en: 'License', ar: 'الترخيص' })}
          </div>
          <Badge
            label={lc === 'expired' ? t({ en: 'Expired', ar: 'منتهي' }) : lc === 'expiring' ? `${daysUntil(building.licenseExpiry)}d` : t({ en: 'Valid', ar: 'ساري' })}
            color={lcfg.color}
            bg={lcfg.bg}
          />
        </div>
        <div style={{ textAlign: isRTL ? 'left' : 'right' }}>
          <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500 }}>
            {t({ en: 'Next Inspection', ar: 'التفتيش القادم' })}
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: daysToInsp < 30 ? '#d97706' : 'var(--text)' }}>
            {daysToInsp < 0
              ? t({ en: 'Overdue', ar: 'متأخر' })
              : `${t({ en: 'In', ar: 'خلال' })} ${daysToInsp} ${t({ en: 'days', ar: 'يوم' })}`}
          </div>
        </div>
      </div>

      {/* Alert/violation badges */}
      {(building.alerts > 0 || building.violations > 0) && (
        <div style={{ display: 'flex', gap: 6, marginTop: -6 }}>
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
          {building.inspFail > 0 && (
            <span style={{ fontSize: 11, fontWeight: 600, color: '#7c2d12', background: '#fee2e2', padding: '2px 8px', borderRadius: 20 }}>
              {building.inspFail} {t({ en: 'inspection fail', ar: 'فشل تفتيش' })}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ─ Buildings page ───────────────────────────────────────────────────── */
export default function Buildings() {
  const { t, navigate, lang } = useApp();
  const isRTL = lang === 'ar';
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('all');

  const filtered = BUILDINGS.filter(b => {
    const matchSearch =
      t(b.name).toLowerCase().includes(search.toLowerCase()) ||
      t(b.address).toLowerCase().includes(search.toLowerCase()) ||
      t(b.type).toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || buildingStatus(b) === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>
            {t({ en: 'Building Portfolio', ar: 'محفظة المباني' })}
          </h1>
          <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
            {BUILDINGS.length} {t({ en: 'buildings registered', ar: 'مبنى مسجل' })}
          </p>
        </div>
      </div>

      <FilterBar
        search={search} setSearch={setSearch}
        filter={filter} setFilter={setFilter}
        t={t} isRTL={isRTL}
      />

      {filtered.length === 0 ? (
        <div style={{
          padding: '48px 20px', textAlign: 'center',
          background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
        }}>
          <div style={{ fontSize: 32, marginBottom: 10 }}>🔍</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 500 }}>
            {t({ en: 'No buildings found', ar: 'لا توجد مباني' })}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
            {t({ en: 'Try adjusting your search or filters', ar: 'جرب تعديل البحث أو الفلتر' })}
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {filtered.map(b => (
            <BuildingCard key={b.id} building={b} t={t} navigate={navigate} isRTL={isRTL} />
          ))}
        </div>
      )}
    </div>
  );
}
