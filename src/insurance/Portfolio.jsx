import { useIns } from './InsurancePortal';
import { INS_PORTFOLIO } from '../data/insurance';
import {
  StatCard, KPIGrid, Badge, RiskGauge,
  riskColor, riskVariant, fmtSAR, Sparkline, ProgressBar,
} from '../components/Shared';
import { PORTFOLIO_VALUE_SPARK, PORTFOLIO_PREMIUM_SPARK, PORTFOLIO_RISK_SPARK } from '../data/insurance';

const ACCENT = '#0F1F3D';

function TrendArrow({ trend }) {
  if (trend === 'up')     return <span style={{ color: '#dc2626', fontWeight: 700, fontSize: 14 }}>↑</span>;
  if (trend === 'down')   return <span style={{ color: '#16a34a', fontWeight: 700, fontSize: 14 }}>↓</span>;
  return <span style={{ color: '#d97706', fontWeight: 700, fontSize: 14 }}>→</span>;
}

function mini(score) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 48, height: 5, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${score}%`, background: riskColor(score), borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color: riskColor(score),
        fontFamily: 'JetBrains Mono, monospace' }}>{score}</span>
    </div>
  );
}

export default function Portfolio() {
  const { t, navigate } = useIns();

  const totalValue    = INS_PORTFOLIO.reduce((s, p) => s + p.value,   0);
  const totalPremiums = INS_PORTFOLIO.reduce((s, p) => s + p.premium, 0);
  const avgRisk       = Math.round(INS_PORTFOLIO.reduce((s, p) => s + p.riskScore, 0) / INS_PORTFOLIO.length);
  const highRisk      = INS_PORTFOLIO.filter(p => p.riskScore >= 60).length;

  const distrib = [
    { label: { en: 'Low Risk',    ar: 'خطر منخفض'  }, range: { en: 'Score < 50',   ar: 'نقاط < 50'  }, count: INS_PORTFOLIO.filter(p => p.riskScore < 50).length,  color: '#16a34a', bg: '#dcfce7' },
    { label: { en: 'Medium Risk', ar: 'خطر متوسط'  }, range: { en: 'Score 50–69',  ar: 'نقاط 50–69' }, count: INS_PORTFOLIO.filter(p => p.riskScore >= 50 && p.riskScore < 70).length, color: '#d97706', bg: '#fef3c7' },
    { label: { en: 'High Risk',   ar: 'خطر مرتفع'  }, range: { en: 'Score ≥ 70',   ar: 'نقاط ≥ 70'  }, count: INS_PORTFOLIO.filter(p => p.riskScore >= 70).length, color: '#dc2626', bg: '#fee2e2' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Portfolio Overview', ar: 'نظرة عامة على المحفظة' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {INS_PORTFOLIO.length} {t({ en: 'active policies', ar: 'وثيقة نشطة' })}
        </p>
      </div>

      {/* KPI bar */}
      <KPIGrid>
        <StatCard label={t({ en: 'Total Insured Value', ar: 'إجمالي القيمة المؤمنة' })}
          value={fmtSAR(totalValue)} sub={t({ en: '6 buildings', ar: '6 مبانٍ' })}
          color={ACCENT} spark={PORTFOLIO_VALUE_SPARK} />
        <StatCard label={t({ en: 'Total Premiums', ar: 'إجمالي الأقساط' })}
          value={fmtSAR(totalPremiums)} sub={t({ en: 'Annual', ar: 'سنوي' })}
          color="#16a34a" spark={PORTFOLIO_PREMIUM_SPARK} />
        <StatCard label={t({ en: 'Avg Risk Score', ar: 'متوسط درجة الخطر' })}
          value={avgRisk} sub={t({ en: '+4 this quarter', ar: '+4 هذا الربع' })}
          color={riskColor(avgRisk)} spark={PORTFOLIO_RISK_SPARK} />
        <StatCard label={t({ en: 'High Risk Policies', ar: 'وثائق عالية الخطر' })}
          value={`${highRisk}/${INS_PORTFOLIO.length}`}
          sub={t({ en: 'require review', ar: 'تحتاج مراجعة' })}
          color="#dc2626" />
      </KPIGrid>

      {/* Policy table */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, marginBottom: 20, overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
          {t({ en: 'All Policies', ar: 'جميع الوثائق' })}
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {[
                  { en: 'Policy ID', ar: 'رقم الوثيقة' },
                  { en: 'Building',  ar: 'المبنى'       },
                  { en: 'Type',      ar: 'النوع'        },
                  { en: 'Insured Value', ar: 'القيمة المؤمنة' },
                  { en: 'Premium',   ar: 'القسط'        },
                  { en: 'Risk Score',ar: 'درجة الخطر'  },
                  { en: 'Loss Ratio',ar: 'نسبة الخسارة' },
                  { en: 'Trend',     ar: 'الاتجاه'     },
                  { en: 'Actions',   ar: 'إجراءات'     },
                ].map(h => (
                  <th key={h.en} style={{ padding: '8px 12px', textAlign: 'left',
                    fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
                    letterSpacing: '0.06em', color: 'var(--text3)', whiteSpace: 'nowrap' }}>
                    {t(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INS_PORTFOLIO.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '10px 12px' }}>
                    <button onClick={() => navigate('detail', p.id)} style={{
                      fontSize: 12, fontWeight: 600, color: ACCENT,
                      fontFamily: 'JetBrains Mono, monospace',
                      background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                      textDecoration: 'underline',
                    }}>{p.id}</button>
                  </td>
                  <td style={{ padding: '10px 12px', fontWeight: 500, color: 'var(--text)' }}>{t(p.name)}</td>
                  <td style={{ padding: '10px 12px', color: 'var(--text2)' }}>{t(p.type)}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', color: ACCENT, fontWeight: 600 }}>
                    {fmtSAR(p.value)}
                  </td>
                  <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', color: '#16a34a', fontWeight: 600 }}>
                    {fmtSAR(p.premium)}
                  </td>
                  <td style={{ padding: '10px 12px' }}>{mini(p.riskScore)}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace',
                    fontWeight: 700, color: p.lossRatio > 0.5 ? '#dc2626' : '#16a34a' }}>
                    {(p.lossRatio * 100).toFixed(0)}%
                  </td>
                  <td style={{ padding: '10px 12px' }}><TrendArrow trend={p.trend} /></td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => navigate('detail', p.id)} style={{
                        padding: '4px 10px', borderRadius: 6, border: `1px solid ${ACCENT}`,
                        background: 'transparent', color: ACCENT, fontSize: 11,
                        fontWeight: 600, cursor: 'pointer',
                      }}>{t({ en: 'Details', ar: 'تفاصيل' })}</button>
                      {p.riskScore >= 65 && (
                        <button onClick={() => navigate('detail', p.id)} style={{
                          padding: '4px 10px', borderRadius: 6, border: '1px solid #dc2626',
                          background: '#fee2e2', color: '#991B1B', fontSize: 11,
                          fontWeight: 600, cursor: 'pointer',
                        }}>{t({ en: 'Review', ar: 'مراجعة' })}</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk distribution */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {distrib.map(d => (
          <div key={d.label.en} style={{
            background: d.bg, border: `1px solid ${d.color}30`,
            borderRadius: 12, padding: '16px 20px',
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: d.color, textTransform: 'uppercase',
              letterSpacing: '0.05em', marginBottom: 4 }}>{t(d.label)}</div>
            <div style={{ fontSize: 11, color: d.color + 'bb', marginBottom: 8 }}>{t(d.range)}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: d.color,
              fontFamily: 'JetBrains Mono, monospace', lineHeight: 1 }}>
              {d.count}
            </div>
            <div style={{ fontSize: 11, color: d.color + 'aa', marginTop: 4 }}>
              {Math.round((d.count / INS_PORTFOLIO.length) * 100)}% {t({ en: 'of portfolio', ar: 'من المحفظة' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
