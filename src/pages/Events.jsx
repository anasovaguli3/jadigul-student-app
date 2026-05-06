import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { eventsData } from '../data/mockData';

export default function Events() {
  const { t, darkMode } = useApp();
  const [events, setEvents] = useState(eventsData);
  const [filter, setFilter] = useState('all');

  const card = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const typeIcons = { official: '🏛️', cultural: '🎭', academic: '🎓', sports: '⚽' };
  const typeLabels = { official: 'Rasmiy', cultural: 'Madaniy', academic: 'Akademik', sports: 'Sport' };
  const typeColors = { official: '#2563eb', cultural: '#7c3aed', academic: '#16a34a', sports: '#dc2626' };

  const filtered = filter === 'all' ? events : events.filter(e => e.type === filter);

  const toggleRegister = (id) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, registered: !e.registered } : e));
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.events}</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['all', 'official', 'cultural', 'academic', 'sports'].map(f => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : ''}`}
            style={filter !== f ? { background: card, color, border: '1.5px solid rgba(128,128,128,0.2)' } : {}}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '📌 Barchasi' : `${typeIcons[f]} ${typeLabels[f]}`}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map(ev => (
          <div key={ev.id} className="card" style={{
            background: card, color, margin: 0,
            borderTop: `4px solid ${typeColors[ev.type]}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: 28 }}>{typeIcons[ev.type]}</span>
              <span className={`badge ${ev.registered ? 'badge-success' : 'badge-gray'}`}>
                {ev.registered ? '✅ Ro\'yxatdan o\'tilgan' : typeLabels[ev.type]}
              </span>
            </div>

            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>{ev.title}</h3>

            <div style={{ fontSize: 13, color: muted, display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 16 }}>
              <div>📅 {ev.date}</div>
              <div>🕐 {ev.time}</div>
              <div>📍 {ev.place}</div>
            </div>

            <button
              className={`btn btn-sm btn-full ${ev.registered ? 'btn-outline' : 'btn-primary'}`}
              onClick={() => toggleRegister(ev.id)}
            >
              {ev.registered ? '❌ Bekor qilish' : '✅ Ro\'yxatdan o\'tish'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
