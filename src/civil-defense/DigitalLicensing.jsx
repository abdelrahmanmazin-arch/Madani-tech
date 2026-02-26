import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { LICENSES, LICENSE_APPS } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge, Tabs } from '../components/Shared';

const ACCENT = '#2563EB';

const STATUS_V = { active: 'green', expiring: 'amber', expired: 'red', pending: 'purple' };
const STATUS_L = {
  active:   { en: 'Active',   ar: 'ساري'           },
  expiring: { en: 'Expiring', ar: 'ينتهي قريباً'   },
  expired:  { en: 'Expired',  ar: 'منتهي'          },
  pending:  { en: 'Pending',  ar: 'قيد المعالجة'   },
};

const STAGES = ['document-review', 'site-inspection', 'compliance-check', 'final-approval'];
const STAGE_L = {
  'document-review':   { en: 'Document Review',   ar: 'مراجعة المستندات' },
  'site-inspection':   { en: 'Site Inspection',   ar: 'فحص الموقع'        },
  'compliance-check':  { en: 'Compliance Check',  ar: 'فحص الامتثال'      },
  'final-approval':    { en: 'Final Approval',    ar: 'الموافقة النهائية'  },
};

export default function DigitalLicensing() {
  const { t } = useCD();
  const [tab, setTab]  = useState('registry');
  const [apps, setApps] = useState(LICENSE_APPS);

  const active   = LICENSES.filter(l => l.status === 'active').length;
  const expiring = LICENSES.filter(l => l.status === 'expiring').length;
  const expired  = LICENSES.filter(l => l.status === 'expired').length;
  const pending  = LICENSES.filter(l => l.status === 'pending').length;

  const advance = (id) => {
    setApps(prev => prev.map(a => {
      if (a.id !== id) return a;
      const idx = STAGES.indexOf(a.stage);
      if (idx < STAGES.length - 1) return { ...a, stage: STAGES[idx + 1], progress: Math.min(100, a.progress + 25) };
      return { ...a, stage: 'approved', progress: 100 };
    }));
  };

  const TABS = [
    { id: 'registry', label: t({ en: 'License Registry',    ar: 'سجل التراخيص'       }) },
    { id: 'apps',     label: t({ en: 'Pending Applications',ar: 'الطلبات المعلقة'     }), badge: apps.filter(a => a.stage !== 'approved').length },
    { id: 'expiry',   label: t({ en: 'Expiry Alerts',        ar: 'تنبيهات الانتهاء'   }), badge: expiring + expired },
  ];

  const sorted = [...LICENSES].sort((a, b) => {
    const ord = { expired: 0, expiring: 1, pending: 2, active: 3 };
    return (ord[a.status] ?? 4) - (ord[b.status] ?? 4);
  });

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Digital Licensing', ar: 'الترخيص الرقمي' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'Full lifecycle management of civil defense safety licenses.', ar: 'إدارة دورة حياة تراخيص السلامة كاملة.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Active Licenses', ar: 'تراخيص سارية' })}
          value={active} color={ACCENT} />
        <StatCard label={t({ en: 'Expiring Soon', ar: 'تنتهي قريباً' })}
          value={expiring} sub={t({ en: 'Within 90 days', ar: 'خلال 90 يوماً' })} color="#d97706" />
        <StatCard label={t({ en: 'Expired', ar: 'منتهية' })}
          value={expired} color="#dc2626" />
        <StatCard label={t({ en: 'Pending Applications', ar: 'طلبات معلقة' })}
          value={pending} color="#7C3AED" />
      </KPIGrid>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Registry */}
        {tab === 'registry' && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {[{ en: 'License ID', ar: 'رقم الترخيص' }, { en: 'Building', ar: 'المبنى' }, { en: 'Type', ar: 'النوع' }, { en: 'Issue Date', ar: 'تاريخ الإصدار' }, { en: 'Expiry', ar: 'الانتهاء' }, { en: 'Days Left', ar: 'أيام متبقية' }, { en: 'Status', ar: 'الحالة' }, { en: 'Actions', ar: 'إجراءات' }].map(h => (
                    <th key={h.en} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 10,
                      fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.filter(l => l.status !== 'pending').map(lic => {
                  const dl = lic.daysLeft;
                  const dlColor = dl === null ? 'var(--text3)' : dl < 0 ? '#dc2626' : dl < 60 ? '#d97706' : '#16a34a';
                  return (
                    <tr key={lic.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: ACCENT, fontSize: 11 }}>{lic.id}</td>
                      <td style={{ padding: '10px 12px', fontWeight: 500, color: 'var(--text)' }}>{t(lic.bldg)}</td>
                      <td style={{ padding: '10px 12px', color: 'var(--text2)', fontSize: 11 }}>{t(lic.type)}</td>
                      <td style={{ padding: '10px 12px', color: 'var(--text3)', fontSize: 11 }}>{lic.issued || '—'}</td>
                      <td style={{ padding: '10px 12px', color: 'var(--text3)', fontSize: 11 }}>{lic.expiry || '—'}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: dlColor, fontSize: 12 }}>
                        {dl === null ? '—' : dl < 0 ? `${Math.abs(dl)}d overdue` : `${dl}d`}
                      </td>
                      <td style={{ padding: '10px 12px' }}><Badge label={t(STATUS_L[lic.status])} variant={STATUS_V[lic.status]} /></td>
                      <td style={{ padding: '10px 12px' }}>
                        <div style={{ display: 'flex', gap: 5 }}>
                          <button style={{ padding: '3px 8px', borderRadius: 5, border: `1px solid ${ACCENT}`,
                            background: 'transparent', color: ACCENT, fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                            {t({ en: 'View', ar: 'عرض' })}
                          </button>
                          {lic.status === 'expired' && (
                            <button style={{ padding: '3px 8px', borderRadius: 5, border: '1px solid #dc2626',
                              background: '#fee2e2', color: '#991B1B', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                              {t({ en: 'Renew', ar: 'تجديد' })}
                            </button>
                          )}
                          {lic.status === 'expiring' && (
                            <button style={{ padding: '3px 8px', borderRadius: 5, border: '1px solid #d97706',
                              background: '#fef3c7', color: '#92400e', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                              {t({ en: 'Remind', ar: 'تذكير' })}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pending Applications */}
        {tab === 'apps' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {apps.map(app => {
              const stageIdx = STAGES.indexOf(app.stage);
              const isDone   = app.stage === 'approved';
              return (
                <div key={app.id} style={{ background: 'var(--surface2)', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>{t(app.bldg)}</div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                          fontWeight: 700, color: 'var(--text3)' }}>{app.id}</span>
                        <span style={{ fontSize: 11, color: 'var(--text3)' }}>{t(app.type)}</span>
                        <span style={{ fontSize: 11, color: 'var(--text3)' }}>· {app.submitted}</span>
                      </div>
                    </div>
                    <Badge label={isDone ? t({ en: 'Approved', ar: 'معتمد' }) : t(STAGE_L[app.stage] || { en: app.stage, ar: app.stage })} variant={isDone ? 'green' : 'blue'} />
                  </div>
                  {/* Progress bar */}
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 10, color: 'var(--text3)' }}>
                        {isDone ? t({ en: 'Completed', ar: 'مكتمل' }) : t(STAGE_L[app.stage] || { en: app.stage, ar: app.stage })}
                      </span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: ACCENT }}>{app.progress}%</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${app.progress}%`,
                        background: isDone ? '#16a34a' : ACCENT, borderRadius: 3, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                  {!isDone && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => advance(app.id)} style={{ padding: '6px 14px', borderRadius: 7,
                        border: 'none', background: ACCENT, color: '#fff',
                        fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                        {t({ en: 'Approve Stage', ar: 'اعتماد المرحلة' })}
                      </button>
                      <button style={{ padding: '6px 14px', borderRadius: 7,
                        border: '1px solid #d97706', background: '#fef3c7',
                        color: '#92400e', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                        {t({ en: 'Request Document', ar: 'طلب مستند' })}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Expiry Alerts */}
        {tab === 'expiry' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {LICENSES.filter(l => l.status === 'expired' || l.status === 'expiring').map(lic => {
              const dl = lic.daysLeft;
              return (
                <div key={lic.id} style={{ display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', padding: '13px 15px',
                  background: lic.status === 'expired' ? '#fee2e2' : '#fef3c7',
                  border: `1px solid ${lic.status === 'expired' ? '#fca5a5' : '#fde68a'}`,
                  borderRadius: 10 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{t(lic.bldg)}</div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--text3)' }}>{lic.id}</span>
                      <Badge label={t(STATUS_L[lic.status])} variant={STATUS_V[lic.status]} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>
                      {t({ en: 'Expiry:', ar: 'الانتهاء:' })} {lic.expiry}
                      {dl !== null && ` (${dl < 0 ? `${Math.abs(dl)}d overdue` : `${dl}d remaining`})`}
                    </div>
                  </div>
                  <button style={{ padding: '7px 14px', borderRadius: 7,
                    border: `1px solid ${lic.status === 'expired' ? '#dc2626' : '#d97706'}`,
                    background: 'white', fontSize: 11, fontWeight: 600, cursor: 'pointer',
                    color: lic.status === 'expired' ? '#991B1B' : '#92400e' }}>
                    {t({ en: 'Send Alert', ar: 'إرسال تنبيه' })}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
