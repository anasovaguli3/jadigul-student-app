import { useApp } from '../context/AppContext';

const menuItems = [
  { key: 'news',      icon: '📰' },
  { key: 'teachers',  icon: '👨‍🏫' },
  { key: 'map',       icon: '🗺️' },
  { key: 'cafeteria', icon: '🍽️' },
  { key: 'library',   icon: '📚' },
  { key: 'rooms',     icon: '🚪' },
  { key: 'sports',    icon: '⚽' },
  { key: 'events',    icon: '🎉' },
  { key: 'ranking',   icon: '🏆' },
  { key: 'council',   icon: '🏛️' },
  { key: 'lostFound', icon: '🔍' },
  { key: 'documents', icon: '📄' },
  { key: 'profile',   icon: '👤' },
  { key: 'settings',  icon: '⚙️' },
];

export default function MoreMenu({ onNavigate, onClose }) {
  const { t, darkMode } = useApp();
  const bg = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const overlay = 'rgba(0,0,0,0.4)';

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 190,
        background: overlay,
        display: 'flex', alignItems: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          background: bg,
          borderRadius: '20px 20px 0 0',
          padding: '16px 16px 80px',
          maxHeight: '75vh',
          overflowY: 'auto',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{
          width: 40, height: 4, borderRadius: 2,
          background: 'rgba(128,128,128,0.3)',
          margin: '0 auto 16px',
        }} />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
        }}>
          {menuItems.map(item => (
            <button
              key={item.key}
              onClick={() => { onNavigate(item.key); onClose(); }}
              style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 6,
                padding: '14px 8px',
                borderRadius: 14,
                border: 'none',
                background: darkMode ? '#0f172a' : '#f8fafc',
                cursor: 'pointer',
                color,
              }}
            >
              <span style={{ fontSize: 24 }}>{item.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 500, textAlign: 'center', lineHeight: 1.3 }}>
                {t[item.key]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
