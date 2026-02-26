import { createContext, useContext, useState } from 'react';
import { PortalShell } from '../components/Shared';
import Portfolio    from './Portfolio';
import PricingModels from './PricingModels';
import LossData     from './LossData';
import PolicyDetail from './PolicyDetail';

export const InsCtx = createContext(null);
export const useIns = () => useContext(InsCtx);

const ACCENT = '#0F1F3D';

const PAGES = {
  portfolio:  { label: { en: 'Portfolio Overview',       ar: 'نظرة عامة على المحفظة' } },
  pricing:    { label: { en: 'Risk-Based Pricing',       ar: 'التسعير قائم على المخاطر' } },
  loss:       { label: { en: 'Loss Data',                ar: 'بيانات الخسائر'           } },
  detail:     { label: { en: 'Policy Detail',            ar: 'تفاصيل الوثيقة'           } },
};

/* ── SVG Icons ─────────────────────────────────────────────────────────── */
const IconGrid = () => (
  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>
);
const IconChart = () => (
  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
  </svg>
);
const IconFile = () => (
  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const NAV_ITEMS = [
  { id: 'portfolio', section: { en: 'PORTFOLIO', ar: 'المحفظة' },       Icon: IconGrid,  label: { en: 'Portfolio Overview', ar: 'نظرة عامة' } },
  { id: 'pricing',   section: { en: 'ANALYTICS', ar: 'التحليلات' },     Icon: IconChart, label: { en: 'Risk-Based Pricing', ar: 'التسعير'    } },
  { id: 'loss',      section: null,                                       Icon: IconFile,  label: { en: 'Loss Data',          ar: 'بيانات الخسائر' } },
];

export default function InsurancePortal({ lang, setLang, setPortal }) {
  const [page, setPage]       = useState('portfolio');
  const [policyId, setPolicyId] = useState(null);

  const t = (obj) => (obj && (obj[lang] || obj.en)) ?? '';
  const isRTL = lang === 'ar';

  const navigate = (p, pid = null) => { setPage(p); setPolicyId(pid); };

  /* ── sidebar nav ─── */
  let lastSection = null;
  const navEl = (
    <>
      {NAV_ITEMS.map(({ id, section, Icon, label }) => {
        const showSection = section && t(section) !== lastSection;
        if (showSection) lastSection = t(section);
        const active = page === id || (page === 'detail' && id === 'portfolio');
        return (
          <div key={id}>
            {showSection && (
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text3)',
                letterSpacing: '0.06em', textTransform: 'uppercase', padding: '10px 8px 4px' }}>
                {t(section)}
              </div>
            )}
            <button onClick={() => navigate(id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 9,
              padding: '9px 10px', borderRadius: 8, fontSize: 13,
              fontWeight: active ? 600 : 400,
              color: active ? ACCENT : 'var(--text2)',
              background: active ? '#EEF2FF' : 'transparent',
              border: 'none', cursor: 'pointer', marginBottom: 2,
              textAlign: isRTL ? 'right' : 'left', transition: 'background 0.12s, color 0.12s',
            }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface2)'; }}
            onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
              <Icon />{t(label)}
            </button>
          </div>
        );
      })}
    </>
  );

  /* ── topbar right ─── */
  const topRight = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {page === 'detail' && (
          <>
            <button onClick={() => navigate('portfolio')} style={{
              fontSize: 12, color: 'var(--text3)', background: 'none', border: 'none',
              cursor: 'pointer', padding: 0,
            }}>
              {t({ en: 'Portfolio', ar: 'المحفظة' })}
            </button>
            <span style={{ color: 'var(--text3)', fontSize: 12 }}>/</span>
          </>
        )}
        <span style={{ fontSize: 14, fontWeight: 600, color: ACCENT }}>
          {t(PAGES[page]?.label || PAGES.portfolio.label)}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)',
          background: 'var(--surface2)', border: '1px solid var(--border)',
          borderRadius: 5, padding: '3px 8px', letterSpacing: '0.04em' }}>
          {t({ en: 'Insurance Intelligence', ar: 'ذكاء التأمين' })}
        </span>
        <button onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')} style={{
          padding: '5px 12px', borderRadius: 7, border: '1px solid var(--border)',
          background: 'var(--surface2)', fontSize: 11, fontWeight: 500,
          color: 'var(--text2)', cursor: 'pointer',
        }}>
          {lang === 'en' ? 'العربية' : 'English'}
        </button>
      </div>
    </div>
  );

  return (
    <InsCtx.Provider value={{ lang, t, navigate, policyId }}>
      <PortalShell
        nav={navEl}
        portalLabel={t({ en: 'Insurance Intelligence', ar: 'ذكاء التأمين' })}
        accent={ACCENT}
        topRight={topRight}
        isRTL={isRTL}
        setPortal={setPortal}
      >
        {page === 'portfolio' && <Portfolio />}
        {page === 'pricing'   && <PricingModels />}
        {page === 'loss'      && <LossData />}
        {page === 'detail'    && <PolicyDetail />}
      </PortalShell>
    </InsCtx.Provider>
  );
}
