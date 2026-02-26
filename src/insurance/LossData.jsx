import { useState } from 'react';
import { useIns } from './InsurancePortal';
import { INS_INCIDENTS, INS_PORTFOLIO } from '../data/insurance';
import { StatCard, KPIGrid, Badge, Tabs, fmtSAR } from '../components/Shared';

const ACCENT = '#0F1F3D';
const GOLD   = '#B45309';

const MONTH_DATA = [
  { m: 'Jul', est: 120_000, conf: 98_000  },
  { m: 'Aug', est: 85_000,  conf: 72_000  },
  { m: 'Sep', est: 210_000, conf: 185_000 },
  { m: 'Oct', est: 65_000,  conf: null    },
  { m: 'Nov', est: 850_000, conf: 920_000 },
  { m: 'Dec', est: 145_000, conf: 138_000 },
  { m: 'Jan', est: 575_000, conf: 392_000 },
  { m: 'Feb', est: 2_515_000, conf: null  },
];

function MiniSparkBars({ data, estColor, confColor }) {
  const max = Math.max(...data.map(d => d.est));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 40 }}>
      {data.map((d, i) => (
        <div key={i} style={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
          <div style={{ width: 6, height: `${(d.est / max) * 38}px`, background: estColor, borderRadius: 2 }} />
          {d.conf && <div style={{ width: 6, height: `${(d.conf / max) * 38}px`, background: confColor, borderRadius: 2, opacity: 0.7 }} />}
        </div>
      ))}
    </div>
  );
}

export default function LossData() {
  const { t } = useIns();
  const [tab, setTab]         = useState('register');
  const [expanded, setExpanded] = useState(null);
  const [policyFilter, setPolicyFilter] = useState('all');

  const settled     = INS_INCIDENTS.filter(i => i.status === 'settled');
  const totalEst    = INS_INCIDENTS.reduce((s, i) => s + i.estLoss, 0);
  const totalConf   = settled.reduce((s, i) => s + (i.confirmed || 0), 0);
  const underAssess = INS_INCIDENTS.filter(i => i.status !== 'settled').reduce((s, i) => s + i.estLoss, 0);
  const accuracy    = settled.length
    ? Math.round((settled.reduce((s, i) => s + (i.confirmed || 0), 0) /
        settled.reduce((s, i) => s + i.estLoss, 0)) * 100)
    : 0;

  const TABS = [
    { id: 'register', label: t({ en: 'Incident Register', ar: 'سجل الحوادث'       }) },
    { id: 'cause',    label: t({ en: 'Cause Analysis',    ar: 'تحليل الأسباب'     }) },
    { id: 'trends',   label: t({ en: 'Loss Trends',       ar: 'اتجاهات الخسائر'  }) },
    { id: 'comp',     label: t({ en: 'Compensation',      ar: 'التعويضات'         }) },
  ];

  const filteredInc = policyFilter === 'all'
    ? INS_INCIDENTS
    : INS_INCIDENTS.filter(i => i.policy === policyFilter);

  const causeGroups = Object.entries(
    INS_INCIDENTS.reduce((acc, i) => {
      const k = t(i.cause).split(',')[0].trim();
      if (!acc[k]) acc[k] = { count: 0, total: 0 };
      acc[k].count++;
      acc[k].total += i.estLoss;
      return acc;
    }, {})
  ).sort((a, b) => b[1].count - a[1].count);

  const maxCause = Math.max(...causeGroups.map(([, v]) => v.count));

  const statusVariant = { settled: 'green', 'under-review': 'amber', assessing: 'blue' };
  const statusLabel   = {
    settled:      { en: 'Settled',      ar: 'مسوى'          },
    'under-review':{ en: 'Under Review', ar: 'قيد المراجعة' },
    assessing:    { en: 'Assessing',    ar: 'قيد التقييم'   },
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Loss Data', ar: 'بيانات الخسائر' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'Incident register and claims accuracy tracking.', ar: 'سجل الحوادث وتتبع دقة المطالبات.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Total Estimated Losses', ar: 'إجمالي الخسائر المقدرة' })}
          value={fmtSAR(totalEst)} color="#dc2626" />
        <StatCard label={t({ en: 'Confirmed Losses', ar: 'الخسائر المؤكدة' })}
          value={fmtSAR(totalConf)} sub={t({ en: 'Settled incidents', ar: 'حوادث مسواة' })} color={GOLD} />
        <StatCard label={t({ en: 'Under Assessment', ar: 'قيد التقييم' })}
          value={fmtSAR(underAssess)} sub={t({ en: 'Not yet confirmed', ar: 'لم يتأكد بعد' })} color="#2563eb" />
        <StatCard label={t({ en: 'AI Estimate Accuracy', ar: 'دقة تقديرات الذكاء الاصطناعي' })}
          value={`${accuracy}%`} sub={t({ en: 'Target: >85%', ar: 'الهدف: >85%' })} color="#16a34a" />
      </KPIGrid>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Incident Register */}
        {tab === 'register' && (
          <div>
            {filteredInc.map(inc => {
              const isExp = expanded === inc.id;
              const conf  = inc.confirmed;
              const acc   = conf ? Math.round((conf / inc.estLoss) * 100) : null;
              return (
                <div key={inc.id}>
                  <div onClick={() => setExpanded(isExp ? null : inc.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 12,
                      padding: '12px 0', borderBottom: '1px solid var(--border)',
                      cursor: 'pointer', transition: 'background 0.1s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                      fontWeight: 700, color: ACCENT, width: 76, flexShrink: 0 }}>{inc.id}</span>
                    <span style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>{t(inc.bldg)}</span>
                    <span style={{ width: 120, fontSize: 12, color: 'var(--text2)' }}>{t(inc.type)}</span>
                    <span style={{ width: 88, fontSize: 11, color: 'var(--text3)' }}>{inc.date}</span>
                    <span style={{ width: 90, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                      color: '#dc2626', fontSize: 12, textAlign: 'right' }}>{fmtSAR(inc.estLoss)}</span>
                    <span style={{ width: 90, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                      color: GOLD, fontSize: 12, textAlign: 'right' }}>{conf ? fmtSAR(conf) : '—'}</span>
                    <div style={{ width: 100, flexShrink: 0 }}>
                      <Badge label={t(statusLabel[inc.status])} variant={statusVariant[inc.status]} />
                    </div>
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="var(--text3)" strokeWidth="2"
                      style={{ transform: isExp ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                  {isExp && (
                    <div style={{ background: '#F8FAFC', border: '1px solid var(--border)',
                      borderRadius: 10, margin: '10px 0 14px', padding: '16px' }} className="animate-fade-in">
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 14 }}>
                        {[
                          { lbl: { en: 'AI Estimated Loss', ar: 'خسارة مقدرة بالذكاء الاصطناعي' }, val: fmtSAR(inc.estLoss), c: '#dc2626' },
                          { lbl: { en: 'Confirmed Loss',    ar: 'الخسارة المؤكدة'                }, val: conf ? fmtSAR(conf) : t({ en: 'Pending', ar: 'قيد الانتظار' }), c: GOLD },
                          { lbl: { en: 'Accuracy',          ar: 'الدقة'                         }, val: acc ? `${acc}%` : '—', c: acc ? (acc > 85 ? '#16a34a' : '#dc2626') : 'var(--text3)' },
                          { lbl: { en: 'Root Cause',        ar: 'السبب الجذري'                  }, val: t(inc.cause), c: 'var(--text)' },
                        ].map((m, i) => (
                          <div key={i}>
                            <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
                              letterSpacing: '0.05em', fontWeight: 600, marginBottom: 3 }}>{t(m.lbl)}</div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: m.c,
                              fontFamily: i < 3 ? 'JetBrains Mono, monospace' : 'inherit' }}>{m.val}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
                        borderRadius: 8, padding: '10px 12px', marginBottom: 12 }}>
                        <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
                          letterSpacing: '0.05em', fontWeight: 600, marginBottom: 4 }}>
                          {t({ en: 'AI Analysis', ar: 'تحليل الذكاء الاصطناعي' })}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>
                          {t({ en: `Incident ${inc.id} was triggered by ${t(inc.cause).toLowerCase()}. AI assessment places estimated losses at ${fmtSAR(inc.estLoss)} based on building profile, sensor logs, and historical loss data for similar incident types.`, ar: `الحادثة ${inc.id} نجمت عن ${t(inc.cause)}. يضع الذكاء الاصطناعي الخسائر المقدرة بـ ${fmtSAR(inc.estLoss)} استناداً إلى ملف المبنى وسجلات المستشعرات.` })}
                        </div>
                      </div>
                      <button style={{ padding: '6px 14px', borderRadius: 7,
                        border: `1px solid ${ACCENT}`, background: '#EEF2FF',
                        color: ACCENT, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                        {t({ en: 'Generate Loss Report', ar: 'إنشاء تقرير الخسارة' })}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Cause Analysis */}
        {tab === 'cause' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {causeGroups.map(([cause, data], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14,
                padding: '12px 14px', background: 'var(--surface2)', borderRadius: 8,
                border: '1px solid var(--border)' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: ACCENT + '15',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 800, color: ACCENT, flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginBottom: 5 }}>{cause}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 5, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(data.count / maxCause) * 100}%`,
                        background: ACCENT, borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: ACCENT,
                      fontFamily: 'JetBrains Mono, monospace', flexShrink: 0 }}>
                      {data.count} {t({ en: 'incidents', ar: 'حوادث' })}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
                    letterSpacing: '0.05em', marginBottom: 2 }}>{t({ en: 'Avg Loss', ar: 'متوسط الخسارة' })}</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
                    fontWeight: 700, color: '#dc2626' }}>
                    {fmtSAR(Math.round(data.total / data.count))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Loss Trends */}
        {tab === 'trends' && (
          <div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16, alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text2)' }}>
                  <span style={{ width: 10, height: 4, background: '#dc2626', borderRadius: 2, display: 'inline-block' }} />
                  {t({ en: 'Estimated', ar: 'مقدرة' })}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text2)' }}>
                  <span style={{ width: 10, height: 4, background: GOLD, borderRadius: 2, display: 'inline-block' }} />
                  {t({ en: 'Confirmed', ar: 'مؤكدة' })}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 80, marginBottom: 16 }}>
              <MiniSparkBars data={MONTH_DATA} estColor="#dc2626" confColor={GOLD} />
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {[{ en: 'Month', ar: 'الشهر' }, { en: 'Estimated', ar: 'مقدرة' }, { en: 'Confirmed', ar: 'مؤكدة' }, { en: 'Variance', ar: 'الفرق' }].map(h => (
                      <th key={h.en} style={{ padding: '7px 12px', textAlign: 'left', fontSize: 10,
                        fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MONTH_DATA.map((d, i) => {
                    const v = d.conf ? d.conf - d.est : null;
                    return (
                      <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '9px 12px', fontWeight: 600, color: 'var(--text)' }}>{d.m}</td>
                        <td style={{ padding: '9px 12px', fontFamily: 'JetBrains Mono, monospace', color: '#dc2626', fontWeight: 700 }}>{fmtSAR(d.est)}</td>
                        <td style={{ padding: '9px 12px', fontFamily: 'JetBrains Mono, monospace', color: GOLD, fontWeight: 700 }}>{d.conf ? fmtSAR(d.conf) : '—'}</td>
                        <td style={{ padding: '9px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: v === null ? 'var(--text3)' : v < 0 ? '#16a34a' : '#dc2626' }}>{v !== null ? ((v >= 0 ? '+' : '') + fmtSAR(Math.abs(v))) : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Compensation */}
        {tab === 'comp' && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {[{ en: 'Incident', ar: 'الحادثة' }, { en: 'Estimated', ar: 'مقدرة' }, { en: 'Approved', ar: 'معتمدة' }, { en: '% of Est.', ar: '% من المقدرة' }, { en: 'Decision Date', ar: 'تاريخ القرار' }, { en: 'Status', ar: 'الحالة' }].map(h => (
                    <th key={h.en} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 10,
                      fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {INS_INCIDENTS.map(inc => {
                  const pct = inc.confirmed ? Math.round((inc.confirmed / inc.estLoss) * 100) : null;
                  return (
                    <tr key={inc.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: ACCENT }}>{inc.id}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', color: '#dc2626', fontWeight: 700 }}>{fmtSAR(inc.estLoss)}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', color: GOLD, fontWeight: 700 }}>{inc.confirmed ? fmtSAR(inc.confirmed) : '—'}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: pct ? (pct > 100 ? '#dc2626' : '#16a34a') : 'var(--text3)' }}>{pct ? `${pct}%` : '—'}</td>
                      <td style={{ padding: '10px 12px', color: 'var(--text3)', fontSize: 11 }}>{inc.status === 'settled' ? inc.date : '—'}</td>
                      <td style={{ padding: '10px 12px' }}><Badge label={t({ settled: { en: 'Approved', ar: 'معتمد' }, 'under-review': { en: 'Pending', ar: 'قيد الانتظار' }, assessing: { en: 'Assessing', ar: 'قيد التقييم' } }[inc.status])} variant={statusVariant[inc.status]} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
