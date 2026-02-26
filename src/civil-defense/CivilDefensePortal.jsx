import { createContext, useContext, useState } from 'react';
import { PortalShell } from '../components/Shared';
import { OPS_INCIDENTS, AI_VIOLATIONS, INSPECTION_QUEUE, LICENSES } from '../data/civil-defense';
import OperationsCenter  from './OperationsCenter';
import DigitalInspection from './DigitalInspection';
import Surveillance      from './Surveillance';
import DigitalLicensing  from './DigitalLicensing';
import PolicyEngine      from './PolicyEngine';
import Training          from './Training';
import AwarenessPlatform from './AwarenessPlatform';

export const CDCtx = createContext(null);
export const useCD = () => useContext(CDCtx);

const ACCENT = '#991B1B'; // deep red

const activeInc   = OPS_INCIDENTS.filter(i => i.status !== 'resolved').length;
const pendingAI   = AI_VIOLATIONS.filter(v => v.status === 'pending').length;
const expiringLic = LICENSES.filter(l => l.status === 'expiring' || l.status === 'expired').length;

/* ── SVG Icons ─────────────────────────────────────────────────────────── */
const IconOps   = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;
const IconInsp  = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;
const IconEye   = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconId    = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>;
const IconGear  = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3m-5.66-14.66-2.12-2.12M19.78 19.78l-2.12-2.12M2 12h3m14 0h3M6.34 17.66l-2.12 2.12M19.78 4.22l-2.12 2.12"/></svg>;
const IconGrad  = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
const IconSpeaker = () => <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 11l19-9v20L3 13v-2z"/><path d="M11.6 16.8a3 3 0 11-5.8-1.6"/></svg>;

const NAV_SECTIONS = [
  {
    section: { en: 'LIVE OPERATIONS', ar: 'العمليات المباشرة' },
    items: [
      { id: 'ops',         Icon: IconOps,     label: { en: 'Operations Center', ar: 'مركز العمليات'    }, badge: activeInc > 0 ? activeInc : null, pulse: true },
      { id: 'inspection',  Icon: IconInsp,    label: { en: 'Digital Inspection', ar: 'التفتيش الرقمي'  }, badge: pendingAI > 0 ? pendingAI : null },
      { id: 'surveillance',Icon: IconEye,     label: { en: 'Surveillance',       ar: 'المراقبة'         } },
    ],
  },
  {
    section: { en: 'SERVICES', ar: 'الخدمات' },
    items: [
      { id: 'licensing',   Icon: IconId,      label: { en: 'Digital Licensing',  ar: 'الترخيص الرقمي'  }, badge: expiringLic > 0 ? expiringLic : null },
      { id: 'policy',      Icon: IconGear,    label: { en: 'Policy Engine',      ar: 'محرك السياسات'    } },
      { id: 'training',    Icon: IconGrad,    label: { en: 'Training & Simulation', ar: 'التدريب والمحاكاة' } },
      { id: 'awareness',   Icon: IconSpeaker, label: { en: 'Awareness Platform', ar: 'منصة التوعية'     } },
    ],
  },
];

const PAGE_ACCENTS = {
  ops:         '#7C3AED',
  inspection:  '#1A6B3A',
  surveillance:'#6D28D9',
  licensing:   '#2563EB',
  policy:      '#0891B2',
  training:    '#DC2626',
  awareness:   '#D97706',
};

export default function CivilDefensePortal({ lang, setLang, setPortal }) {
  const [page, setPage] = useState('ops');

  const t     = (obj) => (obj && (obj[lang] || obj.en)) ?? '';
  const isRTL = lang === 'ar';
  const pageAccent = PAGE_ACCENTS[page] || ACCENT;

  /* ── nav ─── */
  const navEl = (
    <>
      {NAV_SECTIONS.map(({ section, items }) => (
        <div key={section.en}>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text3)',
            letterSpacing: '0.06em', textTransform: 'uppercase', padding: '10px 8px 4px' }}>
            {t(section)}
          </div>
          {items.map(({ id, Icon, label, badge, pulse }) => {
            const active = page === id;
            return (
              <button key={id} onClick={() => setPage(id)} style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 9,
                padding: '8px 10px', borderRadius: 8, fontSize: 13,
                fontWeight: active ? 600 : 400,
                color: active ? pageAccent : 'var(--text2)',
                background: active ? pageAccent + '18' : 'transparent',
                border: 'none', cursor: 'pointer', marginBottom: 2,
                textAlign: isRTL ? 'right' : 'left', transition: 'background 0.12s, color 0.12s',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface2)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                <Icon />
                <span style={{ flex: 1 }}>{t(label)}</span>
                {badge !== null && badge !== undefined && (
                  <span className={pulse ? 'animate-pulse-dot' : ''} style={{
                    fontSize: 10, fontWeight: 700, minWidth: 18, height: 18,
                    borderRadius: 9, background: active ? pageAccent : '#DC2626',
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0 5px',
                  }}>{badge}</span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </>
  );

  const PAGE_LABELS = {
    ops:         { en: 'Operations Center',    ar: 'مركز العمليات'    },
    inspection:  { en: 'Digital Inspection',   ar: 'التفتيش الرقمي'   },
    surveillance:{ en: 'Surveillance',          ar: 'المراقبة'          },
    licensing:   { en: 'Digital Licensing',    ar: 'الترخيص الرقمي'   },
    policy:      { en: 'Policy Engine',        ar: 'محرك السياسات'     },
    training:    { en: 'Training & Simulation',ar: 'التدريب والمحاكاة' },
    awareness:   { en: 'Awareness Platform',   ar: 'منصة التوعية'      },
  };

  const topRight = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: pageAccent }}>
          {t(PAGE_LABELS[page])}
        </span>
        {page === 'ops' && (
          <span className="animate-pulse-dot" style={{
            fontSize: 9, fontWeight: 700, color: '#DC2626',
            background: '#FEE2E2', borderRadius: 10, padding: '2px 8px',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#DC2626', display: 'inline-block' }} />
            LIVE
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)',
          background: 'var(--surface2)', border: '1px solid var(--border)',
          borderRadius: 5, padding: '3px 8px', letterSpacing: '0.04em' }}>
          {t({ en: 'Civil Defense Portal', ar: 'بوابة الدفاع المدني' })}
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
    <CDCtx.Provider value={{ lang, t, page, setPage, pageAccent }}>
      <PortalShell
        nav={navEl}
        portalLabel={t({ en: 'Civil Defense', ar: 'الدفاع المدني' })}
        accent={ACCENT}
        topRight={topRight}
        isRTL={isRTL}
        setPortal={setPortal}
      >
        {page === 'ops'          && <OperationsCenter  />}
        {page === 'inspection'   && <DigitalInspection />}
        {page === 'surveillance' && <Surveillance      />}
        {page === 'licensing'    && <DigitalLicensing  />}
        {page === 'policy'       && <PolicyEngine      />}
        {page === 'training'     && <Training          />}
        {page === 'awareness'    && <AwarenessPlatform />}
      </PortalShell>
    </CDCtx.Provider>
  );
}
