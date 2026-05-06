import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { teachersData } from '../data/mockData';

export default function Teachers() {
  const { t, darkMode } = useApp();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [apptMsg, setApptMsg] = useState('');
  const [apptSent, setApptSent] = useState(false);

  const card = darkMode ? '#1e293b' : '#ffffff';
  const sub = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const filtered = teachersData.filter(tc =>
    tc.name.toLowerCase().includes(search.toLowerCase()) ||
    tc.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleAppt = (e) => {
    e.preventDefault();
    setApptSent(true);
    setTimeout(() => { setSelected(null); setApptSent(false); setApptMsg(''); }, 2000);
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.teachers}</h1>

      <div style={{ marginBottom: 20 }}>
        <div className="search-bar" style={{ background: card, color, border: '1.5px solid rgba(128,128,128,0.2)', maxWidth: '100%' }}>
          <span>🔍</span>
          <input
            placeholder={`${t.search} o'qituvchi...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ color }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {filtered.map(tc => (
          <div key={tc.id} className="card" style={{ background: card, color }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
              <div className="avatar" style={{ width: 50, height: 50, fontSize: 20, background: '#2563eb', flexShrink: 0 }}>
                {tc.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{tc.name}</div>
                <div style={{ fontSize: 12, color: muted, marginTop: 3 }}>{tc.subject}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  {'⭐'.repeat(Math.floor(tc.rating))}
                  <span style={{ fontSize: 12, color: muted }}>{tc.rating}</span>
                </div>
              </div>
            </div>

            <div style={{ fontSize: 13, color: muted }}>
              <div style={{ marginBottom: 6 }}>📧 {tc.email}</div>
              <div style={{ marginBottom: 6 }}>📞 {tc.phone}</div>
              <div style={{ marginBottom: 6 }}>🚪 {t.rooms}: {tc.room}</div>
              <div style={{ marginBottom: 12 }}>🕐 {tc.hours}</div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <a href={`mailto:${tc.email}`} className="btn btn-outline btn-sm">📧 Email</a>
              <button className="btn btn-primary btn-sm" onClick={() => setSelected(tc)}>
                📅 Uchrashув belgilash
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Appointment Modal */}
      {selected && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300
        }} onClick={() => setSelected(null)}>
          <div
            className="card"
            style={{ background: card, color, width: 420, maxWidth: '90vw', margin: 0 }}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: 16, fontSize: 16 }}>
              📅 {selected.name} bilan uchrashув
            </h3>

            {apptSent ? (
              <div className="alert alert-success">✅ So'rov yuborildi! O'qituvchi email orqali javob beradi.</div>
            ) : (
              <form onSubmit={handleAppt}>
                <div className="form-group">
                  <label className="form-label">Sabab</label>
                  <select className="form-select" style={{ color }}>
                    <option>Kurs ishi bo'yicha maslahat</option>
                    <option>Imtihon natijasi</option>
                    <option>Lab ishi tekshirish</option>
                    <option>Boshqa</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Qulay vaqt</label>
                  <input type="datetime-local" className="form-input" style={{ color }} />
                </div>
                <div className="form-group">
                  <label className="form-label">Qo'shimcha xabar</label>
                  <textarea
                    className="form-input"
                    rows={3}
                    value={apptMsg}
                    onChange={e => setApptMsg(e.target.value)}
                    placeholder="Muammo yoki savol..."
                    style={{ color, resize: 'vertical' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Yuborish</button>
                  <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>Bekor</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
