import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { INSPECTION_QUEUE, AI_VIOLATIONS } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge, Tabs } from '../components/Shared';

const ACCENT = '#1A6B3A';

const PRIORITY_V = { high: 'red', medium: 'amber', low: 'green' };
const STATUS_V   = { scheduled: 'blue', 'in-progress': 'amber', completed: 'green' };
const STATUS_L   = {
  scheduled:   { en: 'Scheduled',   ar: 'مجدول'        },
  'in-progress':{ en: 'In Progress', ar: 'جارٍ'          },
  completed:   { en: 'Completed',   ar: 'مكتمل'         },
};
const PRIORITY_L = {
  high:   { en: 'High',   ar: 'عالٍ'    },
  medium: { en: 'Medium', ar: 'متوسط'   },
  low:    { en: 'Low',    ar: 'منخفض'   },
};

function riskColor(s) { return s >= 65 ? '#dc2626' : s >= 40 ? '#d97706' : '#16a34a'; }

export default function DigitalInspection() {
  const { t } = useCD();
  const [tab, setTab] = useState('queue');
  const [violations, setViolations] = useState(AI_VIOLATIONS);
  const [managing, setManaging] = useState(null);

  const queue     = INSPECTION_QUEUE.filter(i => i.status !== 'completed');
  const completed = INSPECTION_QUEUE.filter(i => i.status === 'completed');
  const pending   = violations.filter(v => v.status === 'pending').length;
  const inProg    = INSPECTION_QUEUE.filter(i => i.status === 'in-progress').length;
  const issued    = violations.filter(v => v.status === 'issued').length;
  const accuracy  = violations.length
    ? Math.round((issued / violations.length) * 100)
    : 0;

  const issue = (id) => setViolations(prev =>
    prev.map(v => v.id === id ? { ...v, status: 'issued' } : v)
  );

  const TABS = [
    { id: 'queue',      label: t({ en: 'Inspection Queue',  ar: 'قائمة الانتظار' }), badge: queue.length },
    { id: 'ai',         label: t({ en: 'AI Auto-Violations',ar: 'مخالفات الذكاء الاصطناعي' }), badge: pending },
    { id: 'history',    label: t({ en: 'History',           ar: 'السجل'           }), badge: completed.length },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Digital Inspection', ar: 'التفتيش الرقمي' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'AI-powered inspection management and violation detection.', ar: 'إدارة التفتيش والكشف عن المخالفات بالذكاء الاصطناعي.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Scheduled', ar: 'مجدول' })}
          value={INSPECTION_QUEUE.filter(i => i.status === 'scheduled').length} color={ACCENT} />
        <StatCard label={t({ en: 'In Progress', ar: 'جارٍ' })}
          value={inProg} color="#d97706" />
        <StatCard label={t({ en: 'AI Violations', ar: 'مخالفات AI' })}
          value={pending} sub={t({ en: 'Pending review', ar: 'قيد المراجعة' })} color="#dc2626" />
        <StatCard label={t({ en: 'AI Accuracy', ar: 'دقة AI' })}
          value={`${accuracy}%`} sub={t({ en: 'Target: >90%', ar: 'الهدف: >90%' })} color="#2563eb" />
      </KPIGrid>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Queue tab */}
        {tab === 'queue' && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {[{ en: 'ID', ar: 'المعرف' }, { en: 'Building', ar: 'المبنى' }, { en: 'Inspector', ar: 'المفتش' }, { en: 'Date', ar: 'التاريخ' }, { en: 'AI Risk', ar: 'خطر AI' }, { en: 'Priority', ar: 'الأولوية' }, { en: 'Status', ar: 'الحالة' }, { en: 'Action', ar: 'إجراء' }].map(h => (
                    <th key={h.en} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 10,
                      fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {queue.map(ins => (
                  <tr key={ins.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: ACCENT, fontSize: 11 }}>{ins.id}</td>
                    <td style={{ padding: '10px 12px', fontWeight: 500, color: 'var(--text)' }}>{t(ins.bldg)}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--text2)', fontSize: 11 }}>{ins.inspector}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--text3)', fontSize: 11 }}>{ins.date}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 40, height: 4, background: 'var(--surface3)', borderRadius: 2, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${ins.ai_risk}%`, background: riskColor(ins.ai_risk), borderRadius: 2 }} />
                        </div>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, color: riskColor(ins.ai_risk) }}>{ins.ai_risk}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 12px' }}><Badge label={t(PRIORITY_L[ins.priority])} variant={PRIORITY_V[ins.priority]} /></td>
                    <td style={{ padding: '10px 12px' }}><Badge label={t(STATUS_L[ins.status])} variant={STATUS_V[ins.status]} /></td>
                    <td style={{ padding: '10px 12px' }}>
                      <button onClick={() => setManaging(managing === ins.id ? null : ins.id)} style={{
                        padding: '4px 10px', borderRadius: 6, border: `1px solid ${ACCENT}`,
                        background: managing === ins.id ? ACCENT : 'transparent',
                        color: managing === ins.id ? '#fff' : ACCENT,
                        fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                        {t({ en: 'Manage', ar: 'إدارة' })}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {managing && (() => {
              const ins = INSPECTION_QUEUE.find(i => i.id === managing);
              if (!ins) return null;
              const items = [
                { en: 'Fire extinguisher accessibility', ar: 'إمكانية الوصول لطفايات الحريق' },
                { en: 'Emergency exit clearance',        ar: 'خلو مخارج الطوارئ'              },
                { en: 'Smoke detector coverage',         ar: 'تغطية كاشفات الدخان'            },
                { en: 'Sprinkler system pressure',       ar: 'ضغط نظام الرشاش'               },
                { en: 'Electrical panel safety',         ar: 'سلامة اللوحة الكهربائية'        },
              ];
              return (
                <div style={{ background: '#F0FDF4', border: `1px solid ${ACCENT}40`,
                  borderRadius: 10, margin: '14px 0 0', padding: '16px' }} className="animate-fade-in">
                  <div style={{ fontSize: 13, fontWeight: 700, color: ACCENT, marginBottom: 12 }}>
                    {t({ en: 'Inspection Form', ar: 'نموذج التفتيش' })} — {ins.id}
                  </div>
                  {items.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12,
                      marginBottom: 8 }}>
                      <span style={{ fontSize: 12, color: 'var(--text2)', flex: 1 }}>{t(item)}</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ padding: '3px 10px', borderRadius: 5,
                          border: '1px solid #16a34a', background: '#dcfce7',
                          color: '#166534', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                          {t({ en: 'Pass', ar: 'ناجح' })}
                        </button>
                        <button style={{ padding: '3px 10px', borderRadius: 5,
                          border: '1px solid #dc2626', background: '#fee2e2',
                          color: '#991B1B', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                          {t({ en: 'Fail', ar: 'فاشل' })}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button style={{ marginTop: 10, padding: '7px 18px', borderRadius: 7,
                    border: 'none', background: ACCENT, color: '#fff',
                    fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    {t({ en: 'Submit Report', ar: 'إرسال التقرير' })}
                  </button>
                </div>
              );
            })()}
          </div>
        )}

        {/* AI Auto-Violations */}
        {tab === 'ai' && (
          <div>
            <div style={{ background: '#F0FDF4', border: `1px solid ${ACCENT}40`,
              borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 12, color: ACCENT }}>
              {t({ en: 'AI detects potential violations from camera feeds before human review. Inspectors must confirm before violations are officially issued. Confirmed accuracy: 91%.', ar: 'يكتشف الذكاء الاصطناعي المخالفات المحتملة من الكاميرات. يجب على المفتشين التأكيد قبل الإصدار الرسمي. الدقة المؤكدة: 91%.' })}
            </div>
            {violations.map(v => (
              <div key={v.id} style={{ background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '14px 16px', marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                        fontWeight: 700, color: ACCENT }}>{v.id}</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                        color: 'var(--text3)' }}>{v.cameraId}</span>
                      <Badge label={v.status === 'issued' ? t({ en: 'Issued', ar: 'صادر' }) : t({ en: 'Pending', ar: 'قيد الانتظار' })} variant={v.status === 'issued' ? 'green' : 'amber'} />
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{t(v.type)}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t(v.bldg)} · {v.time}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 3 }}>{t({ en: 'AI Confidence', ar: 'ثقة AI' })}</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 800,
                      color: v.confidence >= 90 ? '#dc2626' : '#d97706' }}>{v.confidence}%</div>
                  </div>
                </div>
                {v.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => issue(v.id)} style={{ padding: '5px 14px', borderRadius: 7,
                      border: 'none', background: ACCENT, color: '#fff',
                      fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                      {t({ en: 'Issue Violation', ar: 'إصدار المخالفة' })}
                    </button>
                    <button style={{ padding: '5px 14px', borderRadius: 7,
                      border: '1px solid var(--border)', background: 'transparent',
                      color: 'var(--text2)', fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>
                      {t({ en: 'View Image', ar: 'عرض الصورة' })}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* History */}
        {tab === 'history' && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {[{ en: 'ID', ar: 'المعرف' }, { en: 'Building', ar: 'المبنى' }, { en: 'Violations', ar: 'مخالفات' }, { en: 'Status', ar: 'الحالة' }, { en: 'Date', ar: 'التاريخ' }].map(h => (
                    <th key={h.en} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 10,
                      fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text3)' }}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {completed.map(ins => (
                  <tr key={ins.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: ACCENT, fontSize: 11 }}>{ins.id}</td>
                    <td style={{ padding: '10px 12px', fontWeight: 500, color: 'var(--text)' }}>{t(ins.bldg)}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <Badge label={String(ins.violations)} variant={ins.violations > 0 ? 'amber' : 'green'} />
                    </td>
                    <td style={{ padding: '10px 12px' }}><Badge label={t(STATUS_L.completed)} variant="green" /></td>
                    <td style={{ padding: '10px 12px', color: 'var(--text3)', fontSize: 11 }}>{ins.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
