import { useState } from 'react';
import { useIns } from './InsurancePortal';
import { INS_PORTFOLIO, INS_RISK_FACTORS, PORTFOLIO_RISK_SPARK } from '../data/insurance';
import {
  StatCard, KPIGrid, RiskGauge, Badge, Tabs, ProgressBar,
  riskColor, riskVariant, fmtSAR,
} from '../components/Shared';

const ACCENT = '#0F1F3D';
const GOLD   = '#B45309';

function recPremium(p)   { return p.value * 0.002 * (p.riskScore / 50); }
function consPremium(p)  { return p.value * 0.0015 * (p.riskScore / 50); }
function compPremium(p)  { return p.value * 0.003 * (p.riskScore / 50); }

export default function PricingModels() {
  const { t } = useIns();
  const [selectedId, setSelectedId] = useState(INS_PORTFOLIO[0].id);
  const [tab, setTab] = useState('factors');

  const sel    = INS_PORTFOLIO.find(p => p.id === selectedId) || INS_PORTFOLIO[0];
  const factors = INS_RISK_FACTORS[sel.id] || [];

  const totalValue   = INS_PORTFOLIO.reduce((s, p) => s + p.value,   0);
  const avgRisk      = Math.round(INS_PORTFOLIO.reduce((s, p) => s + p.riskScore, 0) / INS_PORTFOLIO.length);
  const avgLoss      = INS_PORTFOLIO.reduce((s, p) => s + p.lossRatio, 0) / INS_PORTFOLIO.length;
  const totalGap     = INS_PORTFOLIO.reduce((s, p) => s + (recPremium(p) - p.premium), 0);

  const rec  = recPremium(sel);
  const gap  = rec - sel.premium;
  const gapColor = gap > 0 ? '#dc2626' : '#16a34a';

  const TABS = [
    { id: 'factors',   label: t({ en: 'Risk Factors',        ar: 'عوامل الخطر'        }) },
    { id: 'scenarios', label: t({ en: 'Pricing Scenarios',   ar: 'سيناريوهات التسعير' }) },
    { id: 'benchmark', label: t({ en: 'Portfolio Benchmark', ar: 'مقارنة المحفظة'     }) },
  ];

  const scenarios = [
    { label: { en: 'Conservative',  ar: 'محافظ'      }, premium: consPremium(sel), pct: (consPremium(sel) / sel.value * 100).toFixed(3), highlight: false, badge: null },
    { label: { en: 'Recommended',   ar: 'موصى به'    }, premium: rec,              pct: (rec / sel.value * 100).toFixed(3),              highlight: true,  badge: { en: 'Best Fit', ar: 'الأنسب' } },
    { label: { en: 'Comprehensive', ar: 'شامل'       }, premium: compPremium(sel), pct: (compPremium(sel) / sel.value * 100).toFixed(3), highlight: false, badge: null },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Risk-Based Pricing Models', ar: 'نماذج التسعير القائمة على المخاطر' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'AI-driven premium recommendations based on live risk data.', ar: 'توصيات قسط مدفوعة بالذكاء الاصطناعي.' })}
        </p>
      </div>

      {/* KPI bar */}
      <KPIGrid>
        <StatCard label={t({ en: 'Total Insured Value', ar: 'إجمالي القيمة المؤمنة' })}
          value={fmtSAR(totalValue)} color={ACCENT} />
        <StatCard label={t({ en: 'Avg Portfolio Risk', ar: 'متوسط خطر المحفظة' })}
          value={avgRisk} sub={t({ en: '+4 this quarter', ar: '+4 هذا الربع' })}
          color={riskColor(avgRisk)} spark={PORTFOLIO_RISK_SPARK} />
        <StatCard label={t({ en: 'Portfolio Loss Ratio', ar: 'نسبة خسارة المحفظة' })}
          value={`${(avgLoss * 100).toFixed(0)}%`}
          sub={t({ en: 'Benchmark: 45%', ar: 'المعيار: 45%' })}
          color={avgLoss > 0.45 ? '#dc2626' : '#16a34a'} />
        <StatCard label={t({ en: 'Estimated Pricing Gap', ar: 'فجوة التسعير المقدرة' })}
          value={fmtSAR(Math.abs(totalGap))}
          sub={totalGap > 0 ? t({ en: 'Portfolio underpriced', ar: 'المحفظة منخفضة التسعير' }) : t({ en: 'Portfolio overpriced', ar: 'المحفظة مرتفعة التسعير' })}
          color={GOLD} />
      </KPIGrid>

      {/* Main 2-col layout */}
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>

        {/* Left: Policy selector */}
        <div style={{ width: 300, flexShrink: 0, background: 'var(--surface)',
          border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)',
            fontSize: 11, fontWeight: 700, color: 'var(--text)',
            textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {t({ en: 'Select Policy', ar: 'اختر الوثيقة' })}
          </div>
          {INS_PORTFOLIO.map(p => {
            const isActive = p.id === selectedId;
            return (
              <button key={p.id} onClick={() => setSelectedId(p.id)} style={{
                width: '100%', padding: '12px 14px', border: 'none',
                borderLeft: isActive ? `3px solid ${ACCENT}` : '3px solid transparent',
                background: isActive ? '#EEF2FF' : 'transparent',
                cursor: 'pointer', textAlign: 'left',
                borderBottom: '1px solid var(--border)',
                transition: 'background 0.12s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--surface2)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: isActive ? ACCENT : 'var(--text)' }}>
                    {t(p.name)}
                  </span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
                    fontWeight: 700, color: riskColor(p.riskScore) }}>{p.riskScore}</span>
                </div>
                <div style={{ width: '100%', height: 4, background: 'var(--surface3)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${p.riskScore}%`,
                    background: riskColor(p.riskScore), borderRadius: 2 }} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Policy detail */}
        <div style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, overflow: 'hidden' }}>
          {/* Policy header */}
          <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--border)',
            display: 'flex', gap: 24, alignItems: 'flex-start',
            background: '#FAFBFE' }}>
            <RiskGauge score={sel.riskScore} size={110} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: ACCENT, marginBottom: 3 }}>{t(sel.name)}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 14,
                fontFamily: 'JetBrains Mono, monospace' }}>
                {sel.id} · {t(sel.type)} · {sel.floors}F
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {[
                  { lbl: { en: 'Insured Value', ar: 'القيمة المؤمنة' }, val: fmtSAR(sel.value), c: ACCENT },
                  { lbl: { en: 'Current Premium', ar: 'القسط الحالي' }, val: fmtSAR(sel.premium), c: '#16a34a' },
                  { lbl: { en: 'Recommended', ar: 'الموصى به' }, val: fmtSAR(rec), c: GOLD },
                  { lbl: { en: 'Pricing Gap', ar: 'فجوة التسعير' }, val: (gap >= 0 ? '+' : '') + fmtSAR(gap), c: gapColor },
                  { lbl: { en: 'Loss Ratio', ar: 'نسبة الخسارة' }, val: `${(sel.lossRatio*100).toFixed(0)}%`, c: sel.lossRatio > 0.5 ? '#dc2626' : '#16a34a' },
                  { lbl: { en: 'Risk Trend', ar: 'اتجاه الخطر' }, val: t({ up: { en: '↑ Increasing', ar: '↑ متصاعد' }, down: { en: '↓ Declining', ar: '↓ متراجع' }, stable: { en: '→ Stable', ar: '→ مستقر' } }[sel.trend]), c: sel.trend === 'up' ? '#dc2626' : sel.trend === 'down' ? '#16a34a' : '#d97706' },
                ].map((m, i) => (
                  <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: 8, padding: '8px 10px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text3)', textTransform: 'uppercase',
                      letterSpacing: '0.06em', fontWeight: 600, marginBottom: 3 }}>{t(m.lbl)}</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
                      fontWeight: 700, color: m.c }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ padding: '16px 20px 0' }}>
            <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />
          </div>

          <div style={{ padding: '0 20px 20px' }}>
            {/* Risk Factors */}
            {tab === 'factors' && (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      {[{ en: 'Factor', ar: 'العامل' }, { en: 'Weight', ar: 'الوزن' }, { en: 'Score', ar: 'النقاط' }, { en: 'Benchmark', ar: 'المعيار' }, { en: 'Delta', ar: 'الفرق' }, { en: 'Impact', ar: 'التأثير' }].map(h => (
                        <th key={h.en} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 9,
                          fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {factors.map((f, i) => {
                      const delta = f.score - f.benchmark;
                      const impV  = f.impact === 'high' ? 'red' : f.impact === 'medium' ? 'amber' : 'green';
                      return (
                        <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '9px 10px', fontWeight: 600, color: 'var(--text)' }}>{t(f.factor)}</td>
                          <td style={{ padding: '9px 10px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text2)' }}>{f.weight}%</td>
                          <td style={{ padding: '9px 10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <div style={{ width: 44, height: 4, background: 'var(--surface3)', borderRadius: 2, overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: `${f.score}%`, background: riskColor(100 - f.score), borderRadius: 2 }} />
                              </div>
                              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 11, color: 'var(--text)' }}>{f.score}</span>
                            </div>
                          </td>
                          <td style={{ padding: '9px 10px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text2)', fontSize: 11 }}>{f.benchmark}</td>
                          <td style={{ padding: '9px 10px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 11, color: delta >= 0 ? '#16a34a' : '#dc2626' }}>{delta >= 0 ? '+' : ''}{delta}</td>
                          <td style={{ padding: '9px 10px' }}><Badge label={t({ high: { en: 'High', ar: 'مرتفع' }, medium: { en: 'Med', ar: 'متوسط' }, low: { en: 'Low', ar: 'منخفض' } }[f.impact])} variant={impV} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pricing Scenarios */}
            {tab === 'scenarios' && (
              <div>
                <div style={{ background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: 8,
                  padding: '10px 14px', marginBottom: 16, fontSize: 12, color: ACCENT }}>
                  {t({ en: 'Premiums are calculated as: Insured Value × Rate Multiplier × (Risk Score / 50). Higher risk scores result in proportionally higher recommended premiums.', ar: 'تُحسب الأقساط على أساس: القيمة المؤمنة × معامل المعدل × (درجة الخطر / 50).' })}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                  {scenarios.map((s, i) => (
                    <div key={i} style={{
                      border: s.highlight ? `2px solid ${ACCENT}` : '1px solid var(--border)',
                      background: s.highlight ? '#EEF2FF' : 'var(--surface2)',
                      borderRadius: 12, padding: '18px 16px', position: 'relative',
                    }}>
                      {s.badge && (
                        <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>
                          <Badge label={t(s.badge)} variant="blue" />
                        </div>
                      )}
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>{t(s.label)}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: s.highlight ? ACCENT : 'var(--text)',
                        fontFamily: 'JetBrains Mono, monospace', marginBottom: 4 }}>
                        {fmtSAR(s.premium)}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                        {s.pct}% {t({ en: 'of insured value', ar: 'من القيمة المؤمنة' })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Portfolio Benchmark */}
            {tab === 'benchmark' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[...INS_PORTFOLIO].sort((a, b) => b.riskScore - a.riskScore).map(p => {
                  const isSelected = p.id === sel.id;
                  return (
                    <div key={p.id} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '8px 10px', borderRadius: 8,
                      background: isSelected ? '#EEF2FF' : 'transparent',
                      border: isSelected ? `1px solid ${ACCENT}30` : '1px solid transparent',
                    }}>
                      <div style={{ width: 120, fontSize: 11, fontWeight: isSelected ? 700 : 400,
                        color: isSelected ? ACCENT : 'var(--text2)', flexShrink: 0, lineHeight: 1.3 }}>
                        {t(p.name)}
                      </div>
                      <div style={{ flex: 1, height: 6, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${p.riskScore}%`,
                          background: isSelected ? ACCENT : riskColor(p.riskScore), borderRadius: 3 }} />
                      </div>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700,
                        color: riskColor(p.riskScore), width: 28, textAlign: 'right', flexShrink: 0 }}>
                        {p.riskScore}
                      </span>
                      <span style={{ fontSize: 11, color: p.lossRatio > 0.5 ? '#dc2626' : '#16a34a',
                        fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, width: 36,
                        textAlign: 'right', flexShrink: 0 }}>
                        {(p.lossRatio * 100).toFixed(0)}%
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
