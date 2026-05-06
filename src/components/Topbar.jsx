import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Topbar({ pageName, onNavigate }) {
  const { user, logout, darkMode, setDarkMode, lang, setLang, t, notifications, markNotifRead } = useApp();
  const [showNotif, setShowNotif] = useState(false);
  const unread = notifications.filter(n => !n.read).length;

  const bg = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const border = darkMode ? '1px solid #334155' : '1px solid #e2e8f0';

  const notifIcons = { debt: '⚠️', schedule: '📅', news: '📰', event: '🎉' };

  return (
    <div className="topbar" style={{ background: bg, color, borderBottom: border }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 20, fontWeight: 700 }}>{pageName}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Language switcher — tablet+ only */}
        <select
          className="hide-mobile"
          value={lang}
          onChange={e => setLang(e.target.value)}
          style={{
            padding: '5px 10px', borderRadius: 8, fontSize: 13,
            border: '1.5px solid rgba(128,128,128,0.2)',
            background: darkMode ? '#334155' : '#f8fafc',
            color, cursor: 'pointer'
          }}
        >
          <option value="uz">🇺🇿 UZ</option>
          <option value="ru">🇷🇺 RU</option>
          <option value="en">🇬🇧 EN</option>
        </select>

        {/* Dark mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: '5px 10px', borderRadius: 8, fontSize: 13,
            border: '1.5px solid rgba(128,128,128,0.2)',
            background: darkMode ? '#334155' : '#f8fafc',
            color, cursor: 'pointer'
          }}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotif(!showNotif)}
            style={{
              width: 38, height: 38, borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)',
              background: darkMode ? '#334155' : '#f8fafc',
              cursor: 'pointer', fontSize: 16, position: 'relative', display: 'flex',
              alignItems: 'center', justifyContent: 'center'
            }}
          >
            🔔
            {unread > 0 && (
              <span style={{
                position: 'absolute', top: 2, right: 2,
                background: '#ef4444', color: 'white',
                borderRadius: '50%', width: 16, height: 16,
                fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700
              }}>{unread}</span>
            )}
          </button>

          {showNotif && (
            <div className="notif-panel" style={{ background: darkMode ? '#1e293b' : '#ffffff', border }}>
              <div style={{ padding: '12px 16px', fontWeight: 600, fontSize: 14, borderBottom: border }}>
                {t.notifications} {unread > 0 && <span style={{ color: '#ef4444' }}>({unread})</span>}
              </div>
              {notifications.map(n => (
                <div
                  key={n.id}
                  className={`notif-item ${!n.read ? 'unread' : ''}`}
                  style={{ color }}
                  onClick={() => { markNotifRead(n.id); setShowNotif(false); }}
                >
                  <span>{notifIcons[n.type] || '📌'}</span>
                  <div>
                    <div className="notif-text">{n.message[lang]}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                  {!n.read && <div className="notif-dot" style={{ marginLeft: 'auto' }} />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User avatar + name */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}
          onClick={() => { onNavigate('profile'); setShowNotif(false); }}
        >
          <div className="avatar" style={{ width: 34, height: 34, fontSize: 14 }}>
            {user?.name?.[0]}
          </div>
          <span className="topbar-name" style={{ fontSize: 13, fontWeight: 500 }}>
            {user?.name?.split(' ')[0]}
          </span>
        </div>

        {/* Logout — icon only on mobile */}
        <button
          onClick={logout}
          style={{
            padding: '5px 10px', borderRadius: 8, fontSize: 13,
            background: '#fee2e2', color: '#991b1b', border: 'none', cursor: 'pointer', fontWeight: 500,
            display: 'flex', alignItems: 'center', gap: 4
          }}
        >
          <span>🚪</span>
          <span className="hide-mobile">{t.logout}</span>
        </button>
      </div>

      {showNotif && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 150 }}
          onClick={() => setShowNotif(false)}
        />
      )}
    </div>
  );
}
