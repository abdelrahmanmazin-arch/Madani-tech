import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { TRAINING_PROGRAMS, TRAINING_TEAMS, DRILL_CALENDAR } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge, Tabs } from '../components/Shared';

const ACCENT = '#DC2626';

const TYPE_V = { VR: 'purple', AR: 'blue', SIM: 'amber', AI: 'green' };
const SCORE_COLOR = (s) => s >= 90 ? '#16a34a' : s >= 75 ? '#d97706' : '#dc2626';

const MEDAL = {
  1: { bg: '#FEF3C7', color: '#B45309', label: '1st' },
  2: { bg: '#F3F4F6', color: '#6B7280', label: '2nd' },
  3: { bg: '#FEF2F2', color: '#B45309', label: '3rd' },
};

export default function Training() {
  const { t } = useCD();
  const [tab, setTab] = useState('programs');

  const active   = TRAINING_PROGRAMS.length;
  const enrolled = TRAINING_PROGRAMS.reduce((s, p) => s + p.enrolled, 0);
  const avgScore = Math.round(TRAINING_PROGRAMS.reduce((s, p) => s + p.score, 0) / TRAINING_PROGRAMS.length);
  const drills   = DRILL_CALENDAR.length;

  const TABS = [
    { id: 'programs',  label: t({ en: 'Programs',         ar: 'البرامج'        }) },
    { id: 'leaderboard',label: t({ en: 'Team Performance', ar: 'أداء الفرق'     }) },
    { id: 'calendar',  label: t({ en: 'Drill Calendar',   ar: 'تقويم التدريبات' }) },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Training & Emergency Simulation', ar: 'التدريب والمحاكاة الطارئة' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'VR, AR, and AI-powered training programs for civil defense teams.', ar: 'برامج تدريب بالواقع الافتراضي والمعزز والذكاء الاصطناعي.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Active Programs',  ar: 'برامج نشطة'    })} value={active}             color={ACCENT} />
        <StatCard label={t({ en: 'Total Enrolled',   ar: 'إجمالي المسجلين' })} value={enrolled}          color="#7C3AED" />
        <StatCard label={t({ en: 'Avg Score',        ar: 'متوسط الدرجات'  })} value={`${avgScore}%`}     color="#16a34a" />
        <StatCard label={t({ en: 'Drills This Month',ar: 'تدريبات هذا الشهر' })} value={drills}          color="#d97706" />
      </KPIGrid>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '18px 20px' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} accent={ACCENT} />

        {/* Programs */}
        {tab === 'programs' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {TRAINING_PROGRAMS.map(p => {
              const typeColors = { VR: '#5B21B6', AR: '#1E40AF', SIM: '#92400E', AI: '#166534' };
              const c = typeColors[p.type] || ACCENT;
              const completionPct = Math.round((p.completed / p.enrolled) * 100);
              return (
                <div key={p.id} style={{ background: 'var(--surface2)', border: '1px solid var(--border)',
                  borderRadius: 12, padding: '16px', borderLeft: `4px solid ${c}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <Badge label={p.type} variant={TYPE_V[p.type]} />
                        <span style={{ fontSize: 11, color: 'var(--text3)' }}>{p.duration}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>{t(p.title)}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                        {t({ en: 'Next:', ar: 'القادم:' })} {p.scheduled}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 22, fontWeight: 800,
                        fontFamily: 'JetBrains Mono, monospace',
                        color: SCORE_COLOR(p.score) }}>{p.score}%</div>
                      <div style={{ fontSize: 10, color: 'var(--text3)' }}>{t({ en: 'Avg Score', ar: 'متوسط الدرجة' })}</div>
                    </div>
                  </div>
                  {/* Progress */}
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11,
                      color: 'var(--text3)', marginBottom: 5 }}>
                      <span>{p.completed} / {p.enrolled} {t({ en: 'completed', ar: 'مكتمل' })}</span>
                      <span style={{ fontWeight: 700, color: c }}>{completionPct}%</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${completionPct}%`, background: c, borderRadius: 3 }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ padding: '6px 14px', borderRadius: 7, border: 'none',
                      background: c, color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                      {t({ en: 'Launch', ar: 'إطلاق' })}
                    </button>
                    <button style={{ padding: '6px 14px', borderRadius: 7,
                      border: `1px solid ${c}`, background: 'transparent',
                      color: c, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                      {t({ en: 'Report', ar: 'تقرير' })}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Leaderboard */}
        {tab === 'leaderboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {TRAINING_TEAMS.map((team, i) => {
              const medal    = MEDAL[team.rank];
              const isTop    = team.rank === 1;
              return (
                <div key={team.rank} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '12px 16px', borderRadius: 10,
                  background: isTop ? ACCENT + '12' : 'var(--surface2)',
                  border: isTop ? `1px solid ${ACCENT}40` : '1px solid var(--border)',
                }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 8, flexShrink: 0,
                    background: medal ? medal.bg : '#F3F4F6',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 800,
                    color: medal ? medal.color : '#6B7280',
                  }}>
                    {medal ? medal.label : `${team.rank}th`}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: isTop ? 700 : 500,
                      color: isTop ? ACCENT : 'var(--text)', marginBottom: 6 }}>
                      {t(team.name)}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 5, background: 'var(--surface3)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${team.score}%`,
                          background: isTop ? ACCENT : SCORE_COLOR(team.score), borderRadius: 3 }} />
                      </div>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
                        fontWeight: 700, color: SCORE_COLOR(team.score), flexShrink: 0 }}>
                        {team.score}%
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace',
                      color: 'var(--text)' }}>{team.drills}</div>
                    <div style={{ fontSize: 10, color: 'var(--text3)' }}>{t({ en: 'drills', ar: 'تدريبات' })}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Drill calendar */}
        {tab === 'calendar' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
              <button style={{ padding: '7px 16px', borderRadius: 7, border: 'none',
                background: ACCENT, color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                + {t({ en: 'Schedule Drill', ar: 'جدولة تدريب' })}
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DRILL_CALENDAR.map(dc => {
                const dateObj = new Date(dc.date);
                const typeColors = { VR: '#5B21B6', AR: '#1E40AF', SIM: '#92400E', AI: '#166534' };
                const c = typeColors[dc.type] || ACCENT;
                return (
                  <div key={dc.id} style={{ display: 'flex', gap: 14, alignItems: 'center',
                    padding: '13px 15px', background: 'var(--surface2)',
                    border: '1px solid var(--border)', borderRadius: 10 }}>
                    {/* Date block */}
                    <div style={{ width: 46, height: 46, borderRadius: 8, background: ACCENT,
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      justifyContent: 'center', flexShrink: 0 }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                        {dateObj.getDate()}
                      </div>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)', fontWeight: 600, textTransform: 'uppercase' }}>
                        {dateObj.toLocaleString('en', { month: 'short' })}
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                        <Badge label={dc.type} variant={TYPE_V[dc.type]} />
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{t(dc.program)}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{t(dc.team)}</div>
                    </div>
                    <button style={{ padding: '5px 12px', borderRadius: 6,
                      border: '1px solid var(--border)', background: 'var(--surface)',
                      color: 'var(--text2)', fontSize: 11, fontWeight: 500, cursor: 'pointer', flexShrink: 0 }}>
                      {t({ en: 'Reschedule', ar: 'إعادة الجدولة' })}
                    </button>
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
