import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { scheduleData } from '../data/mockData';

const dayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
const dayNames = { uz: ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'], ru: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'], en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] };

export default function Schedule() {
  const { t, darkMode, lang } = useApp();
  const [activeDay, setActiveDay] = useState('monday');
  const [view, setView] = useState('day');

  const card = darkMode ? '#1e293b' : '#ffffff';
  const sub = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const typeColors = { lecture: { bg: '#dbeafe', color: '#1e40af', label: 'Ma\'ruza' }, lab: { bg: '#dcfce7', color: '#15803d', label: 'Lab' }, seminar: { bg: '#fef9c3', color: '#854d0e', label: 'Seminar' } };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.schedule}</h1>
      <p style={{ color: muted, marginBottom: 20, fontSize: 14 }}>2024/2025 o'quv yili, 2-semestr</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button className={`btn btn-sm ${view === 'day' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setView('day')}>📅 Kun</button>
        <button className={`btn btn-sm ${view === 'week' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setView('week')}>📆 Hafta</button>
      </div>

      {view === 'day' && (
        <>
          <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
            {dayKeys.map((d, i) => (
              <button
                key={d}
                className={`btn btn-sm ${activeDay === d ? 'btn-primary' : ''}`}
                style={activeDay !== d ? { background: card, color, border: '1.5px solid rgba(128,128,128,0.2)' } : {}}
                onClick={() => setActiveDay(d)}
              >
                {(dayNames[lang] || dayNames.uz)[i]}
              </button>
            ))}
          </div>

          <div className="card" style={{ background: card, color }}>
            <div className="schedule-day" style={{ color: muted }}>
              {(dayNames[lang] || dayNames.uz)[dayKeys.indexOf(activeDay)]}
            </div>
            {(scheduleData[activeDay] || []).length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: muted }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>🎉</div>
                <div>Bu kuni dars yo'q</div>
              </div>
            ) : (scheduleData[activeDay] || []).map(l => (
              <div key={l.id} className="lesson-card" style={{ background: sub }}>
                <div>
                  <div className="lesson-time">{l.time}</div>
                  <span className={`lesson-type type-${l.type}`}>{typeColors[l.type]?.label}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="lesson-subject" style={{ color }}>{l.subject}</div>
                  <div className="lesson-meta">🏫 {l.room} &nbsp;•&nbsp; 👨‍🏫 {l.teacher}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {view === 'week' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ minWidth: 700 }}>
            <thead>
              <tr>
                <th style={{ color: muted }}>Vaqt</th>
                {dayKeys.map((d, i) => (
                  <th key={d} style={{ color: muted }}>{(dayNames[lang] || dayNames.uz)[i]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['08:00', '09:45', '11:30', '13:00', '14:00'].map(time => (
                <tr key={time}>
                  <td style={{ color: muted, fontSize: 12, fontWeight: 600 }}>{time}</td>
                  {dayKeys.map(day => {
                    const lesson = (scheduleData[day] || []).find(l => l.time.startsWith(time));
                    return (
                      <td key={day}>
                        {lesson ? (
                          <div style={{
                            background: typeColors[lesson.type]?.bg,
                            color: typeColors[lesson.type]?.color,
                            padding: '6px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600
                          }}>
                            {lesson.subject}
                            <div style={{ fontWeight: 400, opacity: 0.8 }}>{lesson.room}</div>
                          </div>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
