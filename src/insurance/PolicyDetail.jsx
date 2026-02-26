import { useState } from 'react';
import { useIns } from './InsurancePortal';
import { INS_PORTFOLIO, INS_INCIDENTS, INS_RISK_FACTORS } from '../data/insurance';
import { RiskGauge, Tabs, Badge, riskColor, riskVariant, fmtSAR } from '../components/Shared';

const ACCENT = '#0F1F3D';

function Tile({ label, value, color, mono }) {
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '12px 14px' }}>
      <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
        letterSpacing: '0.06em', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700,
        color: color || 'var(--text)',
        fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit' }}>
        {value}
      </div>
    </div>
  );
}

function ImpactBadge({ impact, t }) {
  const v = impact === 'high' ? 'red' : impact === 'medium' ? 'amber' : 'green';
  return <Badge label={t({ high: { en: 'High', ar: 'مرتفع' }, medium: { en: 'Medium', ar: 'متوسط' }, low: { en: 'Low', ar: 'منخفض' } }[impact])} variant={v} />;
}

export default function PolicyDetail() {
  const { t, navigate, policyId } = useIns();
  const [tab, setTab] = useState('factors');

  const policy   = INS_PORTFOLIO.find(p => p.id === policyId) || INS_PORTFOLIO[0];
  const factors  = INS_RISK_FACTORS[policy.id] || [];
  const incidents = INS_INCIDENTS.filter(i => i.policy === policy.id);

  const rec  = policy.value * 0.002 * (policy.riskScore / 50);
  const gap  = rec - policy.premium;
  const gapColor = gap > 0 ? '#dc2626' : '#16a34a';

  const TABS = [
    { id: 'factors', label: t({ en: 'Risk Factors',  ar: 'عوامل الخطر'  }) },
    { id: 'loss',    label: t({ en: 'Loss History',  ar: 'تاريخ الخسائر' }) },
    { id: 'docs',    label: t({ en: 'Documents',     ar: 'الوثائق'       }) },
  ];

  const docs = [
    { name: { en: 'Policy Certificate',    ar: 'شهادة الوثيقة'     }, date: '2024-01-15', type: 'PDF' },
    { name: { en: 'Last Inspection Report',ar: 'تقرير آخر تفتيش'   }, date: '2025-01-22', type: 'PDF' },
    { name: { en: 'Incident Report INC-0041', ar: 'تقرير حادثة INC-0041' }, date: '2025-01-14', type: 'PDF' },
    { name: { en: 'Risk Assessment 2025', ar: 'تقييم المخاطر 2025' }, date: '2025-02-01', type: 'PDF' },
  ];

  return (
    <div>
      {/* Back */}
      <button onClick={() => navigate('portfolio')} style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: 12, color: 'var(--text2)', background: 'none', border: 'none',
        cursor: 'pointer', padding: '0 0 16px', fontWeight: 500,
      }}>
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        {t({ en: 'Back to Portfolio', ar: 'العودة إلى المحفظة' })}
      </button>

      {/* Header card */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '22px 24px', marginBottom: 20,
        display: 'flex', gap: 28, alignItems: 'flex-start',
        boxShadow: 'var(--shadow-sm)' }}>
        {/* Gauge */}
        <div style={{ flexShrink: 0, textAlign: 'center' }}>
          <RiskGauge score={policy.riskScore} size={120} />
          <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 4,
            textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {t({ en: 'Risk Score', ar: 'درجة الخطر' })}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT, lineHeight: 1.2 }}>{t(policy.name)}</h1>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>
                {policy.id} · {t(policy.type)} · {policy.floors}F · {(policy.area/1000).toFixed(0)}k m²
              </div>
            </div>
            <Badge label={t({ en: 'Active Policy', ar: 'وثيقة نشطة' })} variant="green" />
          </div>
          {/* 6 KPI tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            <Tile label={t({ en: 'Insured Value',    ar: 'القيمة المؤمنة' })} value={fmtSAR(policy.value)} color={ACCENT} mono />
            <Tile label={t({ en: 'Annual Premium',   ar: 'القسط السنوي'   })} value={fmtSAR(policy.premium)} color="#16a34a" mono />
            <Tile label={t({ en: 'Recommended',      ar: 'الموصى به'      })} value={fmtSAR(rec)} color="#B45309" mono />
            <Tile label={t({ en: 'Pricing Gap',      ar: 'فجوة التسعير'   })} value={(gap >= 0 ? '+' : '') + fmtSAR(gap)} color={gapColor} mono />
            <Tile label={t({ en: 'Loss Ratio',       ar: 'نسبة الخسارة'   })} value={`${(policy.lossRatio * 100).toFixed(0)}%`} color={policy.lossRatio > 0.5 ? '#dc2626' : '#16a34a'} mono />
            <Tile label={t({ en: 'Risk Trend',       ar: 'اتجاه الخطر'    })} value={t({ up: { en: 'Increasing', ar: 'متصاعد' }, down: { en: 'Declining', ar: 'متراجع' }, stable: { en: 'Stable', ar: 'مستقر' } }[policy.trend])} color={policy.trend === 'up' ? '#dc2626' : policy.trend === 'down' ? '#16a34a' : '#d97706'} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Risk Factors tab */}
        {tab === 'factors' && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {[
                    { en: 'Factor',     ar: 'العامل'      },
                    { en: 'Weight',     ar: 'الوزن'        },
                    { en: 'Score',      ar: 'النقاط'      },
                    { en: 'Benchmark', ar: 'المعيار'       },
                    { en: 'Delta',      ar: 'الفرق'        },
                    { en: 'Impact',     ar: 'التأثير'     },
                  ].map(h => (
                    <th key={h.en} style={{ padding: '8px 12px', textAlign: 'left',
                      fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
                      letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {factors.map((f, i) => {
                  const delta = f.score - f.benchmark;
                  return (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px 12px', fontWeight: 600, color: 'var(--text)' }}>{t(f.factor)}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text2)' }}>{f.weight}%</td>
                      <td style={{ padding: '10px 12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 52, height: 5, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${f.score}%`, background: riskColor(100 - f.score), borderRadius: 3 }} />
                          </div>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: 'var(--text)' }}>{f.score}</span>
                        </div>
                      </td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text2)' }}>{f.benchmark}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                        color: delta >= 0 ? '#16a34a' : '#dc2626' }}>
                        {delta >= 0 ? '+' : ''}{delta}
                      </td>
                      <td style={{ padding: '10px 12px' }}><ImpactBadge impact={f.impact} t={t} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Loss History tab */}
        {tab === 'loss' && (
          <div>
            {incidents.length === 0 ? (
              <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text3)', fontSize: 13 }}>
                {t({ en: 'No incidents recorded for this policy.', ar: 'لا حوادث مسجلة لهذه الوثيقة.' })}
              </div>
            ) : (
              incidents.map(inc => {
                const statusV = inc.status === 'settled' ? 'green' : inc.status === 'under-review' ? 'amber' : 'blue';
                return (
                  <div key={inc.id} style={{ borderBottom: '1px solid var(--border)', padding: '14px 0',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                          fontWeight: 700, color: ACCENT }}>{inc.id}</span>
                        <Badge label={t({ settled: { en: 'Settled', ar: 'مسوى' }, 'under-review': { en: 'Under Review', ar: 'قيد المراجعة' }, assessing: { en: 'Assessing', ar: 'قيد التقييم' } }[inc.status])} variant={statusV} />
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>
                        {t(inc.type)}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                        {inc.date} · {t(inc.cause)}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
                        letterSpacing: '0.05em', marginBottom: 2 }}>{t({ en: 'Est. Loss', ar: 'خسارة مقدرة' })}</div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                        color: '#dc2626', fontSize: 13 }}>{fmtSAR(inc.estLoss)}</div>
                      {inc.confirmed !== null && (
                        <>
                          <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
                            letterSpacing: '0.05em', marginTop: 6, marginBottom: 2 }}>{t({ en: 'Confirmed', ar: 'مؤكدة' })}</div>
                          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                            color: '#B45309', fontSize: 13 }}>{fmtSAR(inc.confirmed)}</div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Documents tab */}
        {tab === 'docs' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {docs.map((d, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 14px', background: 'var(--surface2)', borderRadius: 8,
                border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: '#EEF2FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke={ACCENT} strokeWidth="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{t(d.name)}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{d.date} · {d.type}</div>
                  </div>
                </div>
                <button style={{ padding: '5px 12px', borderRadius: 7,
                  border: `1px solid ${ACCENT}`, background: '#EEF2FF',
                  color: ACCENT, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                  {t({ en: 'Download', ar: 'تحميل' })}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
