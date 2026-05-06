import { useApp } from '../context/AppContext';

export default function Settings() {
  const { t, darkMode, setDarkMode, lang, setLang, user, logout } = useApp();

  const card = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const Row = ({ icon, label, children }) => (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 0', borderBottom: '1px solid rgba(128,128,128,0.1)'
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span style={{ fontSize: 14, color }}>{label}</span>
      </div>
      {children}
    </div>
  );

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.settings}</h1>

      {/* Appearance */}
      <div className="card" style={{ background: card, color }}>
        <div className="card-title" style={{ marginBottom: 4 }}>🎨 Ko'rinish</div>
        <Row icon="🌙" label={t.darkMode}>
          <button className={`toggle ${darkMode ? 'on' : ''}`} onClick={() => setDarkMode(!darkMode)} />
        </Row>
        <Row icon="🌍" label={t.language}>
          <select
            className="form-select"
            style={{ color, width: 140 }}
            value={lang}
            onChange={e => setLang(e.target.value)}
          >
            <option value="uz">🇺🇿 O'zbekcha</option>
            <option value="ru">🇷🇺 Русский</option>
            <option value="en">🇬🇧 English</option>
          </select>
        </Row>
      </div>

      {/* Notifications */}
      <div className="card" style={{ background: card, color }}>
        <div className="card-title" style={{ marginBottom: 4 }}>🔔 Bildirishnomalar</div>
        {[
          { icon: '⚠️', label: 'Akademik qarzdorlik' },
          { icon: '📅', label: 'Jadval o\'zgarishlari' },
          { icon: '📰', label: 'Yangiliklar' },
          { icon: '🎉', label: 'Tadbirlar' },
          { icon: '📄', label: 'Hujjat holati' },
        ].map((item, i) => (
          <Row key={i} icon={item.icon} label={item.label}>
            <button className="toggle on" style={{ background: '#16a34a' }} />
          </Row>
        ))}
      </div>

      {/* Account */}
      <div className="card" style={{ background: card, color }}>
        <div className="card-title" style={{ marginBottom: 4 }}>👤 Hisob</div>
        <Row icon="📧" label="Email">
          <span style={{ fontSize: 13, color: muted }}>{user?.email}</span>
        </Row>
        <Row icon="🆔" label="Talaba ID">
          <span style={{ fontSize: 13, color: muted }}>{user?.studentId}</span>
        </Row>
        <Row icon="🏫" label="Fakultet">
          <span style={{ fontSize: 13, color: muted }}>{user?.faculty}</span>
        </Row>
        <Row icon="📱" label="Telegram bot">
          <button className="btn btn-outline btn-sm">🔗 Ulash</button>
        </Row>
      </div>

      {/* App info */}
      <div className="card" style={{ background: card, color }}>
        <div className="card-title" style={{ marginBottom: 4 }}>ℹ️ Ilova haqida</div>
        <Row icon="📦" label="Versiya"><span style={{ color: muted, fontSize: 13 }}>1.0.0</span></Row>
        <Row icon="🛡️" label="DSDM Loyiha"><span style={{ color: muted, fontSize: 13 }}>2025-yil</span></Row>
      </div>

      <button className="btn btn-danger btn-full" style={{ marginTop: 8 }} onClick={logout}>
        🚪 {t.logout}
      </button>
    </div>
  );
}
