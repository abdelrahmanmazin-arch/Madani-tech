import { useState } from 'react';
import { useCD } from './CivilDefensePortal';
import { OPS_INCIDENTS, OPS_UNITS } from '../data/civil-defense';
import { StatCard, KPIGrid, Badge } from '../components/Shared';

const ACCENT = '#7C3AED';

const SEV_COLOR = { critical: '#dc2626', high: '#d97706', medium: '#2563eb', low: '#6b7280' };
const SEV_VAR   = { critical: 'red',     high: 'amber',   medium: 'blue',    low: 'gray'   };
const UNIT_VAR  = { 'on-scene': 'red', deployed: 'amber', returning: 'blue', available: 'green' };
const UNIT_LABEL = {
  'on-scene':  { en: 'On Scene',  ar: 'في الموقع'    },
  deployed:    { en: 'Deployed',  ar: 'مُوجَّه'       },
  returning:   { en: 'Returning', ar: 'عائد'         },
  available:   { en: 'Available', ar: 'متاح'          },
};
const STATUS_VAR = { active: 'red', responding: 'amber', resolved: 'green' };
const STATUS_LABEL = {
  active:     { en: 'Active',     ar: 'نشط'          },
  responding: { en: 'Responding', ar: 'يستجيب'        },
  resolved:   { en: 'Resolved',   ar: 'تم الحل'      },
};

const FEED = [
  { sev: 'critical', msg: { en: 'Unit-01 reports active fire on floor 72, Kingdom Centre.', ar: 'الوحدة 01 تبلغ عن حريق نشط في الطابق 72.' } },
  { sev: 'high',     msg: { en: 'Unit-05 en route to Al Faisaliah gas leak — ETA 2 min.',   ar: 'الوحدة 05 في طريقها لتسرب غاز الفيصلية.' } },
  { sev: 'warning',  msg: { en: 'Sensor S102 (Heat) entering critical threshold.',           ar: 'مستشعر S102 يدخل حد الخطر الحراري.' } },
  { sev: 'info',     msg: { en: 'Unit-04 cleared INC-0041 — returning to station.',         ar: 'الوحدة 04 أنهت INC-0041 وتعود للمحطة.' } },
  { sev: 'info',     msg: { en: 'Inspection INS-002 now in progress at Al Faisaliah.',      ar: 'بدأ التفتيش INS-002 في مجمع الفيصلية.' } },
];

export default function OperationsCenter() {
  const { t } = useCD();
  const [expanded, setExpanded] = useState(null);
  const [incidents, setIncidents] = useState(OPS_INCIDENTS);

  const active     = incidents.filter(i => i.status === 'active').length;
  const responding = incidents.filter(i => i.status === 'responding').length;
  const onScene    = OPS_UNITS.filter(u => u.status === 'on-scene' || u.status === 'deployed').length;
  const available  = OPS_UNITS.filter(u => u.status === 'available').length;

  const escalate = (id) => setIncidents(prev =>
    prev.map(i => i.id === id ? { ...i, sev: 'critical' } : i)
  );
  const resolve = (id) => {
    setIncidents(prev => prev.map(i => i.id === id ? { ...i, status: 'resolved' } : i));
    setExpanded(null);
  };

  const sorted = [...incidents].sort((a, b) => {
    const ord = { active: 0, responding: 1, resolved: 2 };
    return (ord[a.status] ?? 2) - (ord[b.status] ?? 2);
  });

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: ACCENT }}>
          {t({ en: 'Operations Center', ar: 'مركز العمليات' })}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 3 }}>
          {t({ en: 'Real-time incident response and unit dispatch.', ar: 'الاستجابة الفورية للحوادث وتوجيه الوحدات.' })}
        </p>
      </div>

      <KPIGrid>
        <StatCard label={t({ en: 'Active Incidents', ar: 'حوادث نشطة' })}
          value={active + responding} color="#dc2626" pulse={active > 0} />
        <StatCard label={t({ en: 'Units Deployed', ar: 'وحدات مُوجَّهة' })}
          value={onScene} color="#d97706" />
        <StatCard label={t({ en: 'Units Available', ar: 'وحدات متاحة' })}
          value={available} color="#16a34a" />
        <StatCard label={t({ en: 'Avg Response Time', ar: 'متوسط وقت الاستجابة' })}
          value="4.2m" sub={t({ en: 'Last 10 dispatches', ar: 'آخر 10 توجيهات' })} color={ACCENT} />
      </KPIGrid>

      {/* 2-col layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>

        {/* Left: Incident board */}
        <div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '13px 16px', borderBottom: '1px solid var(--border)',
              fontSize: 13, fontWeight: 700, color: 'var(--text)', display: 'flex',
              justifyContent: 'space-between', alignItems: 'center' }}>
              <span>{t({ en: 'Incident Board', ar: 'لوحة الحوادث' })}</span>
              <span style={{ fontSize: 11, color: 'var(--text3)' }}>
                {sorted.length} {t({ en: 'incidents', ar: 'حوادث' })}
              </span>
            </div>
            {sorted.map(inc => {
              const isExp = expanded === inc.id;
              const sevC  = SEV_COLOR[inc.sev] || '#6b7280';
              return (
                <div key={inc.id}>
                  <div onClick={() => setExpanded(isExp ? null : inc.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 0,
                      borderBottom: '1px solid var(--border)', cursor: 'pointer',
                      transition: 'background 0.1s', opacity: inc.status === 'resolved' ? 0.6 : 1 }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    {/* Severity bar */}
                    <div style={{ width: 4, alignSelf: 'stretch', background: sevC, flexShrink: 0 }} />
                    <div style={{ flex: 1, padding: '12px 14px', display: 'flex',
                      alignItems: 'center', gap: 12 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                        fontWeight: 700, color: sevC, flexShrink: 0 }}>{inc.id}</span>
                      <Badge label={t({ critical: { en: 'Critical', ar: 'حرج' }, high: { en: 'High', ar: 'مرتفع' }, medium: { en: 'Medium', ar: 'متوسط' }, low: { en: 'Low', ar: 'منخفض' } }[inc.sev])} variant={SEV_VAR[inc.sev]} pulse={inc.sev === 'critical' && inc.status === 'active'} />
                      <Badge label={t(STATUS_LABEL[inc.status])} variant={STATUS_VAR[inc.status]} />
                      <span style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>{t(inc.bldg)}</span>
                      <span style={{ fontSize: 11, color: 'var(--text2)', maxWidth: 140, textAlign: 'right' }}>{t(inc.type)}</span>
                      <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace', flexShrink: 0 }}>{inc.unit}</span>
                      <span style={{ fontSize: 10, color: 'var(--text3)', flexShrink: 0 }}>{inc.time}</span>
                      {inc.status !== 'resolved' && (
                        <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                          <button onClick={e => { e.stopPropagation(); escalate(inc.id); }} style={{
                            padding: '3px 8px', borderRadius: 5, border: '1px solid #dc2626',
                            background: '#fee2e2', color: '#991B1B', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                            {t({ en: 'Escalate', ar: 'تصعيد' })}
                          </button>
                          <button onClick={e => { e.stopPropagation(); resolve(inc.id); }} style={{
                            padding: '3px 8px', borderRadius: 5, border: '1px solid #16a34a',
                            background: '#dcfce7', color: '#166534', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
                            {t({ en: 'Close', ar: 'إغلاق' })}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  {isExp && (
                    <div style={{ background: '#F8F9FF', borderBottom: '1px solid var(--border)',
                      padding: '14px 18px', borderLeft: `4px solid ${sevC}` }} className="animate-fade-in">
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                        {[
                          { lbl: { en: 'Building',      ar: 'المبنى'      }, val: t(inc.bldg) },
                          { lbl: { en: 'Incident Type', ar: 'نوع الحادثة' }, val: t(inc.type) },
                          { lbl: { en: 'Assigned Unit', ar: 'الوحدة المكلفة'}, val: inc.unit },
                          { lbl: { en: 'Reported Time', ar: 'وقت الإبلاغ' }, val: inc.time },
                        ].map((m, i) => (
                          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)',
                            borderRadius: 8, padding: '8px 10px' }}>
                            <div style={{ fontSize: 9, color: 'var(--text3)', textTransform: 'uppercase',
                              letterSpacing: '0.05em', fontWeight: 600, marginBottom: 2 }}>{t(m.lbl)}</div>
                            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{m.val}</div>
                          </div>
                        ))}
                      </div>
                      {inc.status !== 'resolved' && (
                        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                          <button style={{ padding: '6px 14px', borderRadius: 7,
                            border: '1px solid #d97706', background: '#fef3c7',
                            color: '#92400e', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                            {t({ en: 'Send Backup', ar: 'إرسال دعم' })}
                          </button>
                          <button onClick={() => resolve(inc.id)} style={{ padding: '6px 14px', borderRadius: 7,
                            border: '1px solid #16a34a', background: '#dcfce7',
                            color: '#166534', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                            {t({ en: 'Close Incident', ar: 'إغلاق الحادثة' })}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Unit status + feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Unit status */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)',
              fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>
              {t({ en: 'Unit Status', ar: 'حالة الوحدات' })} ({OPS_UNITS.length})
            </div>
            {OPS_UNITS.map(u => (
              <div key={u.id} style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                      fontWeight: 700, color: 'var(--text)' }}>{u.id}</span>
                    <Badge label={t(UNIT_LABEL[u.status])} variant={UNIT_VAR[u.status]} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t(u.location)}</div>
                  {u.eta && <div style={{ fontSize: 10, color: '#d97706', fontWeight: 600, marginTop: 2 }}>ETA {u.eta}</div>}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>{u.crew} {t({ en: 'crew', ar: 'طاقم' })}</div>
                  {u.incident && <div style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: '#dc2626', marginTop: 2 }}>{u.incident}</div>}
                </div>
              </div>
            ))}
          </div>

          {/* Live alert feed */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)',
              fontSize: 12, fontWeight: 700, color: 'var(--text)', display: 'flex',
              alignItems: 'center', gap: 6 }}>
              <span className="animate-pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%',
                background: '#dc2626', display: 'inline-block' }} />
              {t({ en: 'Live Alert Feed', ar: 'تغذية التنبيهات المباشرة' })}
            </div>
            {FEED.map((item, i) => {
              const c = item.sev === 'critical' ? '#dc2626' : item.sev === 'high' || item.sev === 'warning' ? '#d97706' : '#2563eb';
              return (
                <div key={i} style={{ padding: '9px 14px', borderBottom: '1px solid var(--border)',
                  display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: c,
                    flexShrink: 0, marginTop: 4 }} />
                  <span style={{ fontSize: 11, color: 'var(--text2)', lineHeight: 1.5 }}>{t(item.msg)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
