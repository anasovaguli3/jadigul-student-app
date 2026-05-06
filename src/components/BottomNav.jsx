import { useApp } from '../context/AppContext';

const items = [
  { key: 'dashboard', icon: '🏠', labelUz: 'Bosh', labelRu: 'Главная', labelEn: 'Home' },
  { key: 'schedule',  icon: '📅', labelUz: 'Jadval', labelRu: 'Расписание', labelEn: 'Schedule' },
  { key: 'grades',    icon: '📊', labelUz: 'Baholar', labelRu: 'Оценки', labelEn: 'Grades' },
  { key: 'chat',      icon: '💬', labelUz: 'Chat', labelRu: 'Чат', labelEn: 'Chat' },
  { key: 'more',      icon: '☰', labelUz: 'Ko\'proq', labelRu: 'Ещё', labelEn: 'More' },
];

export default function BottomNav({ activePage, onNavigate, showMore, setShowMore }) {
  const { darkMode, lang, notifications } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  const bg = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#94a3b8' : '#64748b';

  const getLabel = (item) =>
    lang === 'ru' ? item.labelRu : lang === 'en' ? item.labelEn : item.labelUz;

  const isActive = (key) => {
    if (key === 'more') return showMore;
    return activePage === key && !showMore;
  };

  const handleClick = (key) => {
    if (key === 'more') {
      setShowMore(prev => !prev);
    } else {
      setShowMore(false);
      onNavigate(key);
    }
  };

  return (
    <nav className="bottom-nav" style={{ background: bg }}>
      {items.map(item => (
        <button
          key={item.key}
          className={`bottom-nav-item ${isActive(item.key) ? 'active' : ''}`}
          style={{ color: isActive(item.key) ? '#2563eb' : color, position: 'relative' }}
          onClick={() => handleClick(item.key)}
        >
          <span className="bnav-icon">{item.icon}</span>
          <span>{getLabel(item)}</span>
          {item.key === 'chat' && unread > 0 && (
            <span className="bnav-badge">{unread}</span>
          )}
        </button>
      ))}
    </nav>
  );
}
