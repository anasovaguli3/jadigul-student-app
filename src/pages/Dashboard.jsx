import { useApp } from '../context/AppContext';
import { scheduleData, newsData } from '../data/mockData';

export default function Dashboard({ onNavigate }) {
  const { user, t, darkMode } = useApp();

  const card = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Faqat user ning o'z ma'lumotlari (Firestore dan)
  const grades        = user?.grades || [];
  const hasDebt       = grades.some(g => g.hasDebt);
  const totalCredits  = grades.reduce((s, g) => s + Number(g.credits || 0), 0);
  const avgAttendance = grades.length
    ? Math.round(grades.reduce((s, g) => s + Number(g.attendance || 0), 0) / grades.length)
    : 100; // yangi talaba uchun 100%
  const gpa = grades.filter(g => g.grade > 0).length
    ? (grades.filter(g => g.grade > 0).reduce((s, g) => s + g.grade / 25, 0) / grades.filter(g => g.grade > 0).length).toFixed(2)
    : (user?.gpa > 0 ? user.gpa : '—');

  const todayLessons = scheduleData.monday;

  const stats = [
    { icon: '📊', label: t.gpa,        value: gpa,                                    color: '#2563eb', bg: '#dbeafe' },
    { icon: '📚', label: t.credits,    value: totalCredits > 0 ? totalCredits : '—',  color: '#16a34a', bg: '#dcfce7' },
    { icon: '📅', label: 'Kurs',       value: user?.year ? `${user.year}-kurs` : '—', color: '#7c3aed', bg: '#ede9fe' },
    { icon: '✅', label: t.attendance, value: grades.length ? `${avgAttendance}%` : '—', color: '#d97706', bg: '#fef9c3' },
  ];

  return (
    <div className="page-container">
      {/* Welcome banner — rasm 1 uslubi */}
      <div style={{
        background: 'linear-gradient(135deg, #c4973a 0%, #d4a84b 50%, #b8851e 100%)',
        borderRadius: 16, padding: '24px 28px', marginBottom: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 8px 24px rgba(196,151,58,0.35)', flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 4 }}>
            {new Date().toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <h1 style={{ color: 'white', fontSize: 20, fontWeight: 800, marginBottom: 6 }}>
            {t.welcome}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>
            {user?.faculty} • {user?.year}-kurs{user?.group ? ` • ${user.group}` : ''}
          </p>
          {hasDebt && (
            <div
              onClick={() => onNavigate('grades')}
              style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', padding: '6px 14px', borderRadius: 20, cursor: 'pointer', fontSize: 13, color: 'white', fontWeight: 600 }}>
              ⚠️ Qarzdorlik mavjud — ko'rish
            </div>
          )}
        </div>
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, fontWeight: 700, color: 'white', flexShrink: 0,
          border: '3px solid rgba(255,255,255,0.4)',
        }}>
          {user?.name?.[0]?.toUpperCase()}
        </div>
      </div>

      {/* Stats */}
      <div className="card-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card" style={{ background: card, color }}>
            <div className="stat-icon" style={{ background: s.bg }}>
              {s.icon}
            </div>
            <div className="stat-info">
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="resp-grid-2">
        {/* Today's Schedule */}
        <div className="card" style={{ background: card, color }}>
          <div className="card-header">
            <span className="card-title">📅 Bugungi darslar</span>
            <button className="btn btn-outline btn-sm" onClick={() => onNavigate('schedule')}>
              {t.viewAll}
            </button>
          </div>
          {todayLessons.slice(0, 3).map(l => (
            <div key={l.id} style={{
              display: 'flex', gap: 12, padding: '10px 0',
              borderBottom: `1px solid rgba(128,128,128,0.1)`
            }}>
              <div style={{
                background: '#dbeafe', color: '#1e40af',
                padding: '4px 8px', borderRadius: 6, fontSize: 11,
                fontWeight: 600, whiteSpace: 'nowrap', alignSelf: 'flex-start'
              }}>
                {l.time.split('-')[0]}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{l.subject}</div>
                <div style={{ fontSize: 12, color: muted }}>{l.room} • {l.teacher}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Latest News */}
        <div className="card" style={{ background: card, color }}>
          <div className="card-header">
            <span className="card-title">📰 So'nggi yangiliklar</span>
            <button className="btn btn-outline btn-sm" onClick={() => onNavigate('news')}>
              {t.viewAll}
            </button>
          </div>
          {newsData.slice(0, 3).map(n => (
            <div key={n.id} style={{
              padding: '10px 0', borderBottom: `1px solid rgba(128,128,128,0.1)`
            }}>
              {n.important && <span className="badge badge-danger" style={{ fontSize: 10, marginBottom: 4, display: 'inline-block' }}>Muhim</span>}
              <div style={{ fontWeight: 600, fontSize: 13 }}>{n.title}</div>
              <div style={{ fontSize: 12, color: muted, marginTop: 2 }}>{n.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card" style={{ background: card, color }}>
        <div className="card-title" style={{ marginBottom: 16 }}>⚡ Tez harakatlar</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: '📄 Hujjat so\'rash', page: 'documents' },
            { label: '🚪 Xona bron', page: 'rooms' },
            { label: '📚 Kitob qidirish', page: 'library' },
            { label: '🍽️ Oshxona menyu', page: 'cafeteria' },
            { label: '⚽ Sport', page: 'sports' },
            { label: '🏆 Reyting', page: 'ranking' },
          ].map(a => (
            <button
              key={a.page}
              className="btn btn-outline btn-sm"
              onClick={() => onNavigate(a.page)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
