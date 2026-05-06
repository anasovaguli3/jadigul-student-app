import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import AdminStudents from './AdminStudents';
import AdminDocuments from './AdminDocuments';
import AdminNews from './AdminNews';
import AdminSchedule from './AdminSchedule';
import AdminCurriculum from './AdminCurriculum';
import AdminRanking from './AdminRanking';

const sections = [
  { key: 'students',   icon: '👥', label: 'Talabalar' },
  { key: 'documents',  icon: '📄', label: 'Hujjatlar' },
  { key: 'news',       icon: '📰', label: 'Yangiliklar' },
  { key: 'schedule',   icon: '📅', label: 'Jadval' },
  { key: 'curriculum', icon: '📚', label: 'Dastur' },
  { key: 'ranking',    icon: '🏆', label: 'Reyting' },
];

export default function AdminLayout() {
  const { logout, darkMode, setDarkMode } = useApp();
  const [page,     setPage]     = useState('students');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const bg        = darkMode ? '#0f172a' : '#f8f3eb';
  const sidebarBg = darkMode ? '#0a0f1e' : '#111827';
  const card      = darkMode ? '#1e293b' : '#ffffff';
  const color     = darkMode ? '#e2e8f0' : '#1e293b';
  const muted     = darkMode ? '#94a3b8' : '#64748b';

  const panels = {
    students: AdminStudents, documents: AdminDocuments,
    news: AdminNews, schedule: AdminSchedule,
    curriculum: AdminCurriculum, ranking: AdminRanking,
  };
  const Panel = panels[page];

  const navigateTo = (key) => { setPage(key); setMenuOpen(false); };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(196,151,58,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#c4973a,#d4a84b)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛡️</div>
          <div>
            <div style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>Admin Panel</div>
            <div style={{ color: '#94a3b8', fontSize: 11 }}>Campus App</div>
          </div>
        </div>
        {isMobile && (
          <button onClick={() => setMenuOpen(false)}
            style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: 20, cursor: 'pointer', padding: 4 }}>✕</button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        {sections.map(s => (
          <button key={s.key} onClick={() => navigateTo(s.key)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              width: 'calc(100% - 16px)', margin: '2px 8px',
              padding: '10px 14px', borderRadius: 8,
              border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
              background: page === s.key ? '#ffffff' : 'transparent',
              color: page === s.key ? '#c4973a' : '#94a3b8',
              borderLeft: page === s.key ? '3px solid #c4973a' : '3px solid transparent',
              textAlign: 'left', transition: 'all 0.15s',
            }}>
            <span style={{ fontSize: 18 }}>{s.icon}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </nav>

      {/* Dark mode toggle */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(196,151,58,0.1)' }}>
        <button onClick={() => setDarkMode(!darkMode)}
          style={{
            width: '100%', padding: '9px 14px', borderRadius: 8, border: 'none',
            cursor: 'pointer', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8,
            background: darkMode ? '#ffffff' : 'rgba(196,151,58,0.12)',
            color: darkMode ? '#c4973a' : '#94a3b8',
            transition: 'all 0.2s',
          }}>
          {darkMode ? '☀️' : '🌙'} {darkMode ? 'Kunduzgi rejim' : 'Tungi rejim'}
        </button>
      </div>

      {/* Logout */}
      <button onClick={logout}
        style={{ margin: '8px 16px 16px', padding: '10px', borderRadius: 8, border: 'none', background: '#fee2e2', color: '#991b1b', cursor: 'pointer', fontWeight: 600, width: 'calc(100% - 32px)' }}>
        🚪 Chiqish
      </button>
    </>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: bg }}>

      {/* Desktop Sidebar */}
      {!isMobile && (
        <div style={{ width: 220, background: sidebarBg, display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh', zIndex: 100 }}>
          <SidebarContent />
        </div>
      )}

      {/* Mobile overlay + drawer */}
      {isMobile && menuOpen && (
        <>
          <div onClick={() => setMenuOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 }} />
          <div style={{ position: 'fixed', top: 0, left: 0, width: 260, height: '100vh', background: sidebarBg, display: 'flex', flexDirection: 'column', zIndex: 201, overflowY: 'auto' }}>
            <SidebarContent />
          </div>
        </>
      )}

      {/* Main */}
      <div style={{ marginLeft: isMobile ? 0 : 220, flex: 1, minWidth: 0 }}>

        {/* Topbar */}
        <div style={{ background: card, padding: '0 16px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(128,128,128,0.1)'}`, position: 'sticky', top: 0, zIndex: 50 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isMobile && (
              <button onClick={() => setMenuOpen(true)}
                style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color, padding: '4px 6px' }}>☰</button>
            )}
            <span style={{ fontWeight: 700, fontSize: isMobile ? 16 : 18, color }}>
              {sections.find(s => s.key === page)?.icon}{' '}
              {sections.find(s => s.key === page)?.label}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Dark mode (desktop topbar) */}
            {!isMobile && (
              <button onClick={() => setDarkMode(!darkMode)}
                style={{ background: darkMode ? '#ffffff' : 'rgba(196,151,58,0.1)', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', color: '#c4973a', fontWeight: 600, fontSize: 13 }}>
                {darkMode ? '☀️' : '🌙'}
              </button>
            )}
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#c4973a,#d4a84b)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>A</div>
            {!isMobile && <span style={{ color, fontSize: 14, fontWeight: 500 }}>Administrator</span>}
          </div>
        </div>

        {/* Mobile bottom tabs */}
        {isMobile && (
          <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: card, borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(128,128,128,0.15)'}`, display: 'flex', zIndex: 100, height: 58 }}>
            {sections.map(s => (
              <button key={s.key} onClick={() => setPage(s.key)}
                style={{
                  flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: 2, border: 'none', cursor: 'pointer', fontSize: 9, fontWeight: 600,
                  background: page === s.key ? '#ffffff' : 'transparent',
                  color: page === s.key ? '#c4973a' : '#94a3b8',
                  borderTop: page === s.key ? '2px solid #c4973a' : '2px solid transparent',
                  transition: 'all 0.15s',
                }}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        )}

        <div style={{ padding: isMobile ? '16px 14px' : 24, paddingBottom: isMobile ? 74 : 24 }}>
          <Panel />
        </div>
      </div>
    </div>
  );
}
