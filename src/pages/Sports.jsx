import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { sportsData } from '../data/mockData';

export default function Sports() {
  const { t, darkMode } = useApp();
  const [sports, setSports] = useState(sportsData);

  const card = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const icons = { Futbol: '⚽', Voleybol: '🏐', Basketbol: '🏀', Suzish: '🏊', Karate: '🥋', Shaxmat: '♟️' };

  const toggle = (id) => {
    setSports(prev => prev.map(s =>
      s.id === id
        ? { ...s, enrolled: !s.enrolled, members: s.enrolled ? s.members - 1 : s.members + 1 }
        : s
    ));
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.sports}</h1>
      <p style={{ color: muted, fontSize: 14, marginBottom: 20 }}>Sport seksiyalari jadvali va yozilish</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {sports.map(sp => (
          <div key={sp.id} className="card" style={{ background: card, color, margin: 0 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: sp.enrolled ? 'linear-gradient(135deg, #2563eb, #7c3aed)' : (darkMode ? '#0f172a' : '#f1f5f9'),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26, flexShrink: 0
              }}>
                {icons[sp.name] || '🏋️'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{sp.name}</div>
                <div style={{ fontSize: 12, color: muted, marginTop: 4 }}>👨‍🏫 {sp.coach}</div>
              </div>
              {sp.enrolled && <span className="badge badge-success">Yozilgan</span>}
            </div>

            <div style={{ fontSize: 13, color: muted, marginBottom: 12 }}>
              <div style={{ marginBottom: 6 }}>📅 {sp.schedule}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className="progress-bar" style={{ flex: 1 }}>
                  <div className="progress-fill" style={{
                    width: `${(sp.members / sp.maxMembers) * 100}%`,
                    background: sp.members >= sp.maxMembers ? '#dc2626' : '#2563eb'
                  }} />
                </div>
                <span style={{ fontSize: 11, minWidth: 50 }}>{sp.members}/{sp.maxMembers}</span>
              </div>
            </div>

            <button
              className={`btn btn-sm btn-full ${sp.enrolled ? 'btn-outline' : sp.members >= sp.maxMembers ? '' : 'btn-primary'}`}
              style={sp.members >= sp.maxMembers && !sp.enrolled ? { background: '#f1f5f9', color: '#94a3b8', cursor: 'not-allowed' } : {}}
              disabled={sp.members >= sp.maxMembers && !sp.enrolled}
              onClick={() => toggle(sp.id)}
            >
              {sp.enrolled ? '❌ Chiqish' : sp.members >= sp.maxMembers ? '🔒 To\'lgan' : '✅ Yozilish'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
