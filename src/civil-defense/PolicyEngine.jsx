import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { POLICY_RULES } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge, Tabs } from '../components/Shared';

const ACCENT = '#0891B2';

const SEV_V = { critical: 'red', high: 'amber', medium: 'blue', low: 'gray' };
const SEV_L = {
  critical: { en: 'Critical', ar: 'حرج'    },
  high:     { en: 'High',     ar: 'مرتفع'  },
  medium:   { en: 'Medium',   ar: 'متوسط'  },
  low:      { en: 'Low',      ar: 'منخفض'  },
};
const STA_V = { active: 'green', draft: 'gray', encoding: 'amber' };
const STA_L = {
  active:   { en: 'Active',   ar: 'نشط'           },
  draft:    { en: 'Draft',    ar: 'مسودة'          },
  encoding: { en: 'Encoding', ar: 'قيد الترميز'   },
};

export default function PolicyEngine() {
  const { t } = useCD();
  const [tab, setTab] = useState('rules');
  const [expanded, setExpanded] = useState(null);
  const [formName, setFormName] = useState('');
  const [formDomain, setFormDomain] = useState('');
  const [formSev, setFormSev] = useState('');
  const [formTrigger, setFormTrigger] = useState('');

  const active   = POLICY_RULES.filter(r => r.status === 'active').length;
  const encoded  = POLICY_RULES.filter(r => r.ai_encoded).length;
  const encoding = POLICY_RULES.filter(r => r.status === 'encoding').length;
  const totalV   = POLICY_RULES.reduce((s, r) => s + r.violations, 0);

  const TABS = [
    { id: 'rules',    label: t({ en: 'Policy Rules',    ar: 'قواعد السياسة'   }) },
    { id: 'builder',  label: t({ en: 'Rule Builder',    ar: 'منشئ القواعد'    }) },
    { id: 'perf',     label: t({ en: 'Performance Log', ar: 'سجل الأداء'      }) },
  ];

  const domains = ['Fire Safety', 'Detection', 'Equipment', 'Electrical Safety', 'Evacuation', 'Fire Suppression', 'Training', 'Hazmat'];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Policy Engine', ar: 'محرك السياسات' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'AI-encoded safety regulations driving automated violation detection.', ar: 'لوائح السلامة المُرمَّزة بالذكاء الاصطناعي تقود كشف المخالفات.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Active Rules', ar: 'قواعد نشطة' })} value={active} color={ACCENT} />
        <StatCard label={t({ en: 'AI Encoded', ar: 'مُرمَّز بالذكاء الاصطناعي' })}
          value={encoded} sub={t({ en: `${POLICY_RULES.length} total rules`, ar: `${POLICY_RULES.length} قاعدة إجمالاً` })} color="#16a34a" />
        <StatCard label={t({ en: 'Violations Found', ar: 'مخالفات مكتشفة' })}
          value={totalV} sub={t({ en: 'All-time total', ar: 'المجموع الكلي' })} color="#dc2626" />
        <StatCard label={t({ en: 'Encoding In Progress', ar: 'جاري الترميز' })}
          value={encoding} color="#d97706" />
      </KPIGrid>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Rules table */}
        {tab === 'rules' && (
          <div>
            {POLICY_RULES.map(rule => {
              const isExp = expanded === rule.id;
              return (
                <div key={rule.id}>
                  <div onClick={() => setExpanded(isExp ? null : rule.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 12,
                      padding: '11px 0', borderBottom: '1px solid var(--border)',
                      cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                      fontWeight: 700, color: ACCENT, width: 64, flexShrink: 0 }}>{rule.id}</span>
                    <span style={{ flex: 1, fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{t(rule.name)}</span>
                    <span style={{ width: 110, fontSize: 11, color: 'var(--text3)' }}>{t(rule.domain)}</span>
                    <span style={{ width: 80 }}>
                      {rule.ai_encoded
                        ? <Badge label={t({ en: 'AI Encoded', ar: 'مُرمَّز' })} variant="cyan" />
                        : <Badge label={t({ en: 'Manual',    ar: 'يدوي'    })} variant="gray" />}
                    </span>
                    <span style={{ width: 70 }}><Badge label={t(SEV_L[rule.severity])} variant={SEV_V[rule.severity]} /></span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700,
                      color: rule.violations > 0 ? '#dc2626' : 'var(--text3)', width: 36, textAlign: 'right' }}>
                      {rule.violations}
                    </span>
                    <span style={{ width: 70 }}><Badge label={t(STA_L[rule.status])} variant={STA_V[rule.status]} /></span>
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="var(--text3)" strokeWidth="2"
                      style={{ transform: isExp ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                  {isExp && (
                    <div style={{ background: '#F0F9FF', border: '1px solid #BAE6FD',
                      borderRadius: 8, margin: '8px 0 12px', padding: '14px 16px' }} className="animate-fade-in">
                      <div style={{ fontSize: 12, fontWeight: 700, color: ACCENT, marginBottom: 8 }}>
                        {t({ en: 'Trigger Condition', ar: 'شرط الإطلاق' })}
                      </div>
                      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
                        borderRadius: 6, padding: '8px 12px', fontSize: 12,
                        color: 'var(--text2)', marginBottom: 12, fontFamily: 'JetBrains Mono, monospace' }}>
                        {rule.trigger}
                      </div>
                      <div style={{ display: 'flex', gap: 16 }}>
                        {[
                          { lbl: { en: 'AI Status',   ar: 'حالة AI'    }, val: rule.ai_encoded ? t({ en: 'Encoded', ar: 'مُرمَّز' }) : t({ en: 'Not encoded', ar: 'غير مُرمَّز' }) },
                          { lbl: { en: 'Total Fires', ar: 'مخالفات'    }, val: rule.violations },
                          { lbl: { en: 'Severity',    ar: 'الخطورة'   }, val: t(SEV_L[rule.severity]) },
                        ].map((m, i) => (
                          <div key={i}>
                            <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase',
                              letterSpacing: '0.05em', fontWeight: 600, marginBottom: 2 }}>{t(m.lbl)}</div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{m.val}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Rule Builder */}
        {tab === 'builder' && (
          <div style={{ display: 'flex', gap: 20 }}>
            {/* Form */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 14 }}>
                {t({ en: 'New Policy Rule', ar: 'قاعدة سياسة جديدة' })}
              </div>
              {[
                { lbl: { en: 'Rule Name', ar: 'اسم القاعدة' }, el: (
                  <input value={formName} onChange={e => setFormName(e.target.value)}
                    placeholder={t({ en: 'e.g. Sprinkler Head Obstruction', ar: 'مثال: انسداد رأس الرشاش' })}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--border)',
                      borderRadius: 7, fontSize: 12, color: 'var(--text)', background: 'var(--surface)', outline: 'none' }} />
                )},
                { lbl: { en: 'Domain', ar: 'المجال' }, el: (
                  <select value={formDomain} onChange={e => setFormDomain(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--border)',
                      borderRadius: 7, fontSize: 12, color: 'var(--text)', background: 'var(--surface)', outline: 'none' }}>
                    <option value="">{t({ en: 'Select domain…', ar: 'اختر المجال…' })}</option>
                    {domains.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                )},
                { lbl: { en: 'Severity', ar: 'الخطورة' }, el: (
                  <select value={formSev} onChange={e => setFormSev(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--border)',
                      borderRadius: 7, fontSize: 12, color: 'var(--text)', background: 'var(--surface)', outline: 'none' }}>
                    <option value="">{t({ en: 'Select severity…', ar: 'اختر الخطورة…' })}</option>
                    {['critical', 'high', 'medium', 'low'].map(s => (
                      <option key={s} value={s}>{t(SEV_L[s])}</option>
                    ))}
                  </select>
                )},
                { lbl: { en: 'Trigger Condition', ar: 'شرط الإطلاق' }, el: (
                  <textarea value={formTrigger} onChange={e => setFormTrigger(e.target.value)}
                    placeholder={t({ en: 'Describe in natural language what triggers this rule…', ar: 'صف بلغة طبيعية ما يُطلق هذه القاعدة…' })}
                    rows={3}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--border)',
                      borderRadius: 7, fontSize: 12, color: 'var(--text)', background: 'var(--surface)',
                      outline: 'none', resize: 'vertical', fontFamily: 'inherit' }} />
                )},
              ].map((row, i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)',
                    display: 'block', marginBottom: 5 }}>{t(row.lbl)}</label>
                  {row.el}
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ padding: '8px 18px', borderRadius: 7, border: 'none',
                  background: ACCENT, color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  {t({ en: 'Save & AI Encode', ar: 'حفظ وترميز بالذكاء الاصطناعي' })}
                </button>
                <button style={{ padding: '8px 18px', borderRadius: 7,
                  border: '1px solid var(--border)', background: 'var(--surface2)',
                  color: 'var(--text2)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>
                  {t({ en: 'Preview', ar: 'معاينة' })}
                </button>
              </div>
            </div>
            {/* Encoding status panel */}
            <div style={{ width: 240, flexShrink: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>
                {t({ en: 'Encoding Status', ar: 'حالة الترميز' })}
              </div>
              {POLICY_RULES.map(r => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8,
                  marginBottom: 8 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                    background: r.status === 'active' && r.ai_encoded ? '#16a34a'
                      : r.status === 'encoding' ? '#d97706' : '#9ca3af',
                  }} className={r.status === 'encoding' ? 'animate-pulse-dot' : ''} />
                  <span style={{ fontSize: 11, color: 'var(--text2)', flex: 1, lineHeight: 1.3 }}>{t(r.name)}</span>
                  <span style={{ fontSize: 9, color: r.status === 'active' && r.ai_encoded ? '#16a34a' : r.status === 'encoding' ? '#d97706' : '#9ca3af', fontWeight: 600 }}>
                    {r.ai_encoded ? t({ en: 'Done', ar: 'تم' }) : r.status === 'encoding' ? t({ en: 'In Progress', ar: 'جارٍ' }) : t({ en: 'Pending', ar: 'معلق' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Log */}
        {tab === 'perf' && (
          <div>
            {[...POLICY_RULES].sort((a, b) => b.violations - a.violations).map(r => (
              <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                  fontWeight: 700, color: ACCENT, width: 64, flexShrink: 0 }}>{r.id}</span>
                <span style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>{t(r.name)}</span>
                <div style={{ width: 120, height: 6, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', background: r.violations > 10 ? '#dc2626' : r.violations > 3 ? '#d97706' : ACCENT,
                    width: `${(r.violations / 19) * 100}%`, borderRadius: 3 }} />
                </div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700,
                  color: r.violations > 0 ? '#dc2626' : 'var(--text3)', width: 40, textAlign: 'right', flexShrink: 0 }}>
                  {r.violations}
                </span>
                <span style={{ fontSize: 10, color: 'var(--text3)', width: 60 }}>
                  {t({ en: 'violations', ar: 'مخالفات' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
