import { createContext, useContext, useState } from 'react';
import Dashboard      from './pages/Dashboard';
import Buildings      from './pages/Buildings';
import BuildingDetail from './pages/BuildingDetail';
import Marketplace    from './pages/Marketplace';
import InsurancePortal    from './insurance/InsurancePortal';
import CivilDefensePortal from './civil-defense/CivilDefensePortal';

/* ─ Context ─────────────────────────────────────────────────────────── */
export const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);

/* ─ SVG Icons ────────────────────────────────────────────────────────── */
const GridIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>
);
const BuildingIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/><path d="M9 10h1m4 0h1M9 14h1m4 0h1"/>
  </svg>
);
const ShopIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);
const SaqrLogo = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect width="28" height="28" rx="7" fill="var(--primary)"/>
    <path d="M8 20L14 8L20 20" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10.5 16h7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="14" cy="8" r="1.5" fill="white"/>
  </svg>
);

/* ─ Nav items ─────────────────────────────────────────────────────────── */
const NAV = [
  { id: 'dashboard',   Icon: GridIcon,     label: { en: 'Dashboard',    ar: 'لوحة التحكم' } },
  { id: 'buildings',   Icon: BuildingIcon, label: { en: 'Buildings',    ar: 'المباني'      } },
  { id: 'marketplace', Icon: ShopIcon,     label: { en: 'Marketplace',  ar: 'المتجر'       } },
];

const PAGE_TITLES = {
  dashboard:       { en: 'Dashboard',      ar: 'لوحة التحكم'  },
  buildings:       { en: 'Buildings',      ar: 'المباني'       },
  'building-detail': { en: 'Building Detail', ar: 'تفاصيل المبنى' },
  marketplace:     { en: 'Marketplace',    ar: 'المتجر'        },
};

/* ─ App ──────────────────────────────────────────────────────────────── */
const PORTAL_DOTS = [
  { id: 'commercial',  label: 'Commercial',   c: '#1b4f72' },
  { id: 'insurance',   label: 'Insurance',    c: '#0F1F3D' },
  { id: 'cd',          label: 'Civil Defense', c: '#991B1B' },
];

export default function App() {
  const [lang, setLang]           = useState('en');
  const [portal, setPortal]       = useState('commercial');
  const [page, setPage]           = useState('dashboard');
  const [buildingId, setBuildingId] = useState(null);

  const t  = (obj) => (obj && (obj[lang] || obj.en)) ?? '';
  const isRTL = lang === 'ar';

  const navigate = (p, bid = null) => {
    setPage(p);
    setBuildingId(bid);
  };

  const activeNavId = page === 'building-detail' ? 'buildings' : page;

  if (portal === 'insurance') return <InsurancePortal lang={lang} setLang={setLang} setPortal={setPortal} />;
  if (portal === 'cd')        return <CivilDefensePortal lang={lang} setLang={setLang} setPortal={setPortal} />;

  return (
    <AppCtx.Provider value={{ lang, t, navigate, buildingId }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} style={{ display: 'flex', height: '100%' }}>

        {/* ── Sidebar ────────────────────────────────────────────────── */}
        <aside style={{
          width: 224,
          flexShrink: 0,
          background: 'var(--surface)',
          borderRight: isRTL ? 'none' : '1px solid var(--border)',
          borderLeft:  isRTL ? '1px solid var(--border)' : 'none',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {/* Logo */}
          <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <SaqrLogo />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)', letterSpacing: '-0.01em' }}>
                Madani Tech
              </div>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>
                {t({ en: 'Saqr Platform', ar: 'منظومة صقر' })}
              </div>
            </div>
          </div>

          {/* Portal switcher */}
          <div style={{ padding: '8px 12px 10px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text3)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '2px 4px 6px' }}>
              Portals
            </div>
            {PORTAL_DOTS.map(p => (
              <button key={p.id} onClick={() => setPortal(p.id)} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                width: '100%', padding: '4px 8px', borderRadius: 6,
                border: 'none', background: 'transparent', cursor: 'pointer',
                fontSize: 11, fontWeight: p.id === 'commercial' ? 700 : 500,
                color: p.id === 'commercial' ? p.c : 'var(--text3)',
                textAlign: isRTL ? 'right' : 'left',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: p.c, flexShrink: 0 }} />
                {p.label}
              </button>
            ))}
          </div>

          {/* Nav */}
          <nav style={{ flex: 1, padding: '10px 10px 0' }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text3)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '8px 8px 4px' }}>
              {t({ en: 'Navigation', ar: 'التنقل' })}
            </div>
            {NAV.map(({ id, Icon, label }) => {
              const active = activeNavId === id;
              return (
                <button
                  key={id}
                  onClick={() => navigate(id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: '9px 10px',
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: active ? 600 : 400,
                    color: active ? 'var(--primary)' : 'var(--text2)',
                    background: active ? 'var(--primary-light)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    marginBottom: 2,
                    textAlign: isRTL ? 'right' : 'left',
                    transition: 'background 0.12s, color 0.12s',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface2)'; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                >
                  <Icon />
                  {t(label)}
                </button>
              );
            })}
          </nav>

          {/* Lang toggle */}
          <div style={{ padding: '14px 14px 18px', borderTop: '1px solid var(--border)' }}>
            <button
              onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid var(--border)',
                background: 'var(--surface2)',
                fontSize: 12,
                fontWeight: 500,
                color: 'var(--text2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 14 }}>{lang === 'en' ? '🇸🇦' : '🇬🇧'}</span>
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </aside>

        {/* ── Main ───────────────────────────────────────────────────── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'var(--bg)' }}>

          {/* Topbar */}
          <header style={{
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            padding: '0 24px',
            height: 52,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {page === 'building-detail' && (
                <>
                  <button
                    onClick={() => navigate('buildings')}
                    style={{ fontSize: 13, color: 'var(--text3)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    {t({ en: 'Buildings', ar: 'المباني' })}
                  </button>
                  <span style={{ color: 'var(--text3)', fontSize: 13 }}>/</span>
                </>
              )}
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
                {t(PAGE_TITLES[page] || PAGE_TITLES.dashboard)}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text3)',
                background: 'var(--surface2)',
                border: '1px solid var(--border)',
                borderRadius: 5,
                padding: '3px 8px',
                letterSpacing: '0.04em',
              }}>
                {t({ en: 'Commercial Portal', ar: 'البوابة التجارية' })}
              </span>
            </div>
          </header>

          {/* Content */}
          <main style={{ flex: 1, overflow: 'auto', padding: 24 }} className="animate-fade-in">
            {page === 'dashboard'        && <Dashboard />}
            {page === 'buildings'        && <Buildings />}
            {page === 'building-detail'  && <BuildingDetail />}
            {page === 'marketplace'      && <Marketplace />}
          </main>
        </div>

      </div>
    </AppCtx.Provider>
  );
}
