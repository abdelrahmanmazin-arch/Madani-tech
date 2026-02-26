import { useState } from 'react';
import { useApp } from '../App';
import { PRODUCTS } from '../data/products';

/* ─ Badge configs ────────────────────────────────────────────────────── */
const BADGE_CFG = {
  OFFICIAL:  { bg: '#1a6b3a', color: '#fff', label: { en: 'Official',  ar: 'رسمي'    } },
  CERTIFIED: { bg: '#2563eb', color: '#fff', label: { en: 'Certified', ar: 'معتمد'   } },
  NEW:       { bg: '#7c3aed', color: '#fff', label: { en: 'New',       ar: 'جديد'    } },
  AI:        { bg: '#d97706', color: '#fff', label: { en: 'AI',        ar: 'ذكاء اصطناعي' } },
};

/* ─ Feature check icon ───────────────────────────────────────────────── */
const CheckIcon = ({ color }) => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 1 }}>
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

/* ─ Product card ─────────────────────────────────────────────────────── */
function ProductCard({ product, t, isRTL }) {
  const badge = BADGE_CFG[product.badge];
  const features = t(product.features);

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)',
      transition: 'box-shadow 0.15s, border-color 0.15s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      e.currentTarget.style.borderColor = 'var(--border-strong)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      e.currentTarget.style.borderColor = 'var(--border)';
    }}
    >
      {/* Color bar + header */}
      <div style={{
        padding: '18px 20px 16px',
        borderBottom: '1px solid var(--border)',
        background: product.color + '08',
        borderTop: `3px solid ${product.color}`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {badge && (
              <span style={{
                fontSize: 10, fontWeight: 700,
                background: badge.bg, color: badge.color,
                padding: '2px 8px', borderRadius: 4,
                letterSpacing: '0.05em',
              }}>
                {t(badge.label)}
              </span>
            )}
            <span style={{
              fontSize: 10, fontWeight: 600,
              background: 'var(--surface3)', color: 'var(--text3)',
              padding: '2px 8px', borderRadius: 4,
            }}>
              {t(product.category)}
            </span>
          </div>
          {product.installed && (
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: '#16a34a', background: '#dcfce7',
              padding: '3px 9px', borderRadius: 20,
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {t({ en: 'Installed', ar: 'مثبت' })}
            </span>
          )}
        </div>

        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, marginBottom: 6 }}>
          {t(product.name)}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text3)' }}>
          {product.vendor}
        </div>
      </div>

      {/* Description */}
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.65 }}>
          {t(product.desc)}
        </p>
      </div>

      {/* Features */}
      <div style={{ padding: '14px 20px', flex: 1 }}>
        <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 10 }}>
          {t({ en: 'Key Features', ar: 'المميزات الرئيسية' })}
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
          {features.map((f, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 12, color: 'var(--text2)', lineHeight: 1.45 }}>
              <CheckIcon color={product.color} />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)' }}>
        <button style={{
          width: '100%',
          padding: '9px',
          borderRadius: 8,
          border: `1.5px solid ${product.color}`,
          background: product.installed ? product.color + '12' : product.color,
          color: product.installed ? product.color : '#fff',
          fontSize: 12,
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          {product.installed
            ? t({ en: 'Manage', ar: 'إدارة' })
            : t({ en: 'Request Installation', ar: 'طلب التثبيت' })}
        </button>
      </div>
    </div>
  );
}

/* ─ Marketplace page ─────────────────────────────────────────────────── */
export default function Marketplace() {
  const { t, lang } = useApp();
  const isRTL = lang === 'ar';
  const [filter, setFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');

  const categories = [
    { id: 'all',                   label: { en: 'All',          ar: 'الكل'   } },
    { id: 'Subscription & Devices', label: { en: 'Subscription', ar: 'اشتراك' } },
    { id: 'Devices',               label: { en: 'Devices',      ar: 'أجهزة'  } },
    { id: 'Data',                  label: { en: 'Data & AI',    ar: 'بيانات' } },
  ];

  const installedCount = PRODUCTS.filter(p => p.installed).length;

  const filtered = PRODUCTS.filter(p => {
    const matchInstall = filter === 'all' || (filter === 'installed' ? p.installed : !p.installed);
    const matchCat = catFilter === 'all' || t(p.category) === catFilter || p.category.en === catFilter;
    return matchInstall && matchCat;
  });

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>
          {t({ en: 'Saqr Marketplace', ar: 'سوق منظومة صقر' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: `${PRODUCTS.length} products · ${installedCount} installed`, ar: `${PRODUCTS.length} منتج · ${installedCount} مثبت` })}
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Install filter */}
        <div style={{ display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 3 }}>
          {[
            { id: 'all',        label: { en: 'All',       ar: 'الكل'     } },
            { id: 'installed',  label: { en: 'Installed', ar: 'مثبت'     } },
            { id: 'available',  label: { en: 'Available', ar: 'متاح'     } },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding: '5px 13px',
                borderRadius: 6,
                border: 'none',
                background: filter === f.id ? 'var(--primary)' : 'transparent',
                color: filter === f.id ? '#fff' : 'var(--text2)',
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

        {/* Category filter */}
        <div style={{ display: 'flex', gap: 4 }}>
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setCatFilter(c.id)}
              style={{
                padding: '6px 13px',
                borderRadius: 7,
                border: '1px solid',
                borderColor: catFilter === c.id ? 'var(--primary)' : 'var(--border)',
                background: catFilter === c.id ? 'var(--primary-light)' : 'var(--surface)',
                color: catFilter === c.id ? 'var(--primary)' : 'var(--text2)',
                fontSize: 12,
                fontWeight: catFilter === c.id ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.12s',
              }}
            >
              {t(c.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div style={{ padding: '48px 20px', textAlign: 'center', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
          <div style={{ fontSize: 32, marginBottom: 10 }}>📦</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 500 }}>
            {t({ en: 'No products match the current filters', ar: 'لا توجد منتجات تطابق الفلتر الحالي' })}
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} t={t} isRTL={isRTL} />
          ))}
        </div>
      )}
    </div>
  );
}
