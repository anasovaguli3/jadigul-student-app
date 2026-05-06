import { useApp } from '../context/AppContext';

const navItems = [
  { key: 'dashboard', icon: '🏠', section: 'main' },
  { key: 'schedule', icon: '📅', section: 'main' },
  { key: 'grades', icon: '📊', section: 'main' },
  { key: 'teachers', icon: '👨‍🏫', section: 'main' },
  { key: 'news', icon: '📰', section: 'main' },
  { key: 'map', icon: '🗺️', section: 'campus' },
  { key: 'cafeteria', icon: '🍽️', section: 'campus' },
  { key: 'rooms', icon: '🚪', section: 'campus' },
  { key: 'library', icon: '📚', section: 'campus' },
  { key: 'sports', icon: '⚽', section: 'campus' },
  { key: 'events', icon: '🎉', section: 'social' },
  { key: 'chat', icon: '💬', section: 'social' },
  { key: 'ranking', icon: '🏆', section: 'social' },
  { key: 'council', icon: '🏛️', section: 'social' },
  { key: 'lostFound', icon: '🔍', section: 'social' },
  { key: 'documents', icon: '📄', section: 'services' },
  { key: 'profile', icon: '👤', section: 'services' },
  { key: 'settings', icon: '⚙️', section: 'services' },
];

const sectionLabels = {
  main: 'Asosiy',
  campus: 'Kampus',
  social: 'Ijtimoiy',
  services: 'Xizmatlar',
};

export default function Sidebar({ activePage, onNavigate, dark }) {
  const { t, notifications } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  const bg = '#111827';
  const color = '#8b9bb4';
  const activeColor = 'white';

  const sections = ['main', 'campus', 'social', 'services'];

  return (
    <div className="sidebar" style={{ background: bg, color }}>
      <div className="sidebar-logo" style={{ borderBottom: '1px solid rgba(196,151,58,0.2)' }}>
        <div className="logo-icon" style={{ background: 'linear-gradient(135deg,#c4973a,#d4a84b)' }}>🎓</div>
        <span className="logo-text" style={{ color: 'white', fontSize: 14, fontWeight: 700 }}>Campus App</span>
      </div>

      {sections.map(section => (
        <div key={section} className="nav-section">
          <div className="nav-label">{sectionLabels[section]}</div>
          {navItems.filter(i => i.section === section).map(item => (
            <button
              key={item.key}
              className={`nav-item ${activePage === item.key ? 'active' : ''}`}
              style={{ color: activePage === item.key ? activeColor : color }}
              onClick={() => onNavigate(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{t[item.key]}</span>
              {item.key === 'notifications' && unreadCount > 0 && (
                <span className="badge">{unreadCount}</span>
              )}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
