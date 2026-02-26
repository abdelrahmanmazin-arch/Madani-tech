import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { AWARENESS_CAMPAIGNS, LESSONS_LEARNED, CONTENT_LIBRARY } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge, Tabs } from '../components/Shared';

const ACCENT = '#D97706';

const CAM_V  = { active: 'green', planned: 'blue', completed: 'gray' };
const CAM_L  = {
  active:    { en: 'Active',    ar: 'نشط'     },
  planned:   { en: 'Planned',   ar: 'مخطط'    },
  completed: { en: 'Completed', ar: 'مكتمل'   },
};
const SEV_V  = { critical: 'red', high: 'amber', medium: 'blue', low: 'gray' };
const SEV_L  = {
  critical: { en: 'Critical', ar: 'حرج'    },
  high:     { en: 'High',     ar: 'مرتفع'  },
  medium:   { en: 'Medium',   ar: 'متوسط'  },
  low:      { en: 'Low',      ar: 'منخفض'  },
};
const CAM_BORDER = { active: '#16a34a', planned: '#2563eb', completed: '#9ca3af' };

function fmtReach(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

export default function AwarenessPlatform() {
  const { t } = useCD();
  const [tab, setTab]   = useState('campaigns');
  const [lessons, setLessons] = useState(LESSONS_LEARNED);

  const active     = AWARENESS_CAMPAIGNS.filter(c => c.status === 'active').length;
  const totalReach = AWARENESS_CAMPAIGNS.reduce((s, c) => s + c.reach, 0);
  const docCount   = lessons.length;
  const applied    = lessons.filter(l => l.applied).length;

  const applyLesson = (id) => setLessons(prev =>
    prev.map(l => l.id === id ? { ...l, applied: true } : l)
  );

  const TABS = [
    { id: 'campaigns', label: t({ en: 'Campaigns',       ar: 'الحملات'         }) },
    { id: 'lessons',   label: t({ en: 'Lessons Learned', ar: 'الدروس المستفادة' }) },
    { id: 'library',   label: t({ en: 'Content Library', ar: 'مكتبة المحتوى'   }) },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Digital Awareness Platform', ar: 'منصة التوعية الرقمية' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'Public safety campaigns, lessons learned, and content management.', ar: 'حملات السلامة العامة والدروس المستفادة وإدارة المحتوى.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Active Campaigns',    ar: 'حملات نشطة'          })} value={active}             color={ACCENT} />
        <StatCard label={t({ en: 'Total Reach',         ar: 'الوصول الإجمالي'      })} value={fmtReach(totalReach)} color="#2563eb" />
        <StatCard label={t({ en: 'Lessons Documented',  ar: 'دروس موثقة'           })} value={docCount}           color="#7C3AED" />
        <StatCard label={t({ en: 'Lessons Applied',     ar: 'دروس مُطبَّقة'        })} value={applied}            color="#16a34a" />
      </KPIGrid>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Campaigns */}
        {tab === 'campaigns' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {AWARENESS_CAMPAIGNS.map(cam => {
              const bc = CAM_BORDER[cam.status];
              return (
                <div key={cam.id} style={{ background: 'var(--surface2)', border: '1px solid var(--border)',
                  borderRadius: 12, padding: '16px', borderLeft: `4px solid ${bc}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                        <Badge label={t(CAM_L[cam.status])} variant={CAM_V[cam.status]} />
                        <span style={{ fontSize: 11, color: 'var(--text3)' }}>{cam.date}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>{t(cam.title)}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t(cam.channel)}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 2 }}>{t({ en: 'Reach', ar: 'الوصول' })}</div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18,
                        fontWeight: 800, color: '#2563eb' }}>{fmtReach(cam.reach)}</div>
                      {cam.engagement > 0 && (
                        <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 600, marginTop: 2 }}>
                          {(cam.engagement * 100).toFixed(1)}% {t({ en: 'engagement', ar: 'تفاعل' })}
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ padding: '6px 14px', borderRadius: 7,
                      border: '1px solid var(--border)', background: 'var(--surface)',
                      color: 'var(--text2)', fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>
                      {t({ en: 'Report', ar: 'تقرير' })}
                    </button>
                    {cam.status !== 'completed' && (
                      <button style={{ padding: '6px 14px', borderRadius: 7, border: 'none',
                        background: ACCENT, color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                        {t({ en: 'Manage', ar: 'إدارة' })}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Lessons Learned */}
        {tab === 'lessons' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {lessons.map(l => (
              <div key={l.id} style={{ background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: 12, padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 5 }}>
                      <Badge label={t(l.category)} variant="purple" />
                      <Badge label={t(SEV_L[l.sev])} variant={SEV_V[l.sev]} />
                      {l.applied && <Badge label={t({ en: 'Applied', ar: 'مُطبَّق' })} variant="green" />}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{t(l.title)}</div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 11, color: 'var(--text3)' }}>
                        {l.insights} {t({ en: 'insights', ar: 'رؤى' })}
                      </span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                        color: '#dc2626', fontWeight: 600 }}>
                        {l.incident}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={{ padding: '6px 14px', borderRadius: 7,
                    border: '1px solid var(--border)', background: 'var(--surface)',
                    color: 'var(--text2)', fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>
                    {t({ en: 'View Lesson', ar: 'عرض الدرس' })}
                  </button>
                  {!l.applied && (
                    <button onClick={() => applyLesson(l.id)} style={{ padding: '6px 14px', borderRadius: 7,
                      border: 'none', background: ACCENT, color: '#fff',
                      fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                      {t({ en: 'Apply Lesson', ar: 'تطبيق الدرس' })}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Content Library */}
        {tab === 'library' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              {CONTENT_LIBRARY.map((cat, i) => {
                const colors = [ACCENT, '#2563eb', '#7C3AED', '#1A6B3A', '#0891B2', '#DC2626'];
                const c = colors[i % colors.length];
                return (
                  <div key={i} style={{ background: c + '10', border: `1px solid ${c}30`,
                    borderRadius: 12, padding: '18px 18px', cursor: 'pointer',
                    transition: 'box-shadow 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: c,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{t(cat.category)}</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22,
                      fontWeight: 800, color: c, lineHeight: 1 }}>{cat.count}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>
                      {t({ en: 'items', ar: 'عنصر' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
