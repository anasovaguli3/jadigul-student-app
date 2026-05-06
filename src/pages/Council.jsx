import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { councilData } from '../data/mockData';

export default function Council() {
  const { t, darkMode } = useApp();
  const [initiatives, setInitiatives] = useState(councilData.initiatives);

  const card = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const vote = (id) => {
    setInitiatives(prev => prev.map(i =>
      i.id === id && !i.voted
        ? { ...i, voted: true, votes: i.votes + 1 }
        : i
    ));
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.council}</h1>

      <div className="resp-grid-2">
        {/* News */}
        <div>
          <div className="card" style={{ background: card, color }}>
            <div className="card-title" style={{ marginBottom: 16 }}>📰 Kengash yangiliklari</div>
            {councilData.news.map(n => (
              <div key={n.id} style={{ padding: '12px 0', borderBottom: '1px solid rgba(128,128,128,0.1)' }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{n.title}</div>
                <div style={{ fontSize: 13, color: muted, marginBottom: 6 }}>{n.body}</div>
                <div style={{ fontSize: 11, color: muted }}>📅 {n.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Voting */}
        <div>
          <div className="card" style={{ background: card, color }}>
            <div className="card-title" style={{ marginBottom: 16 }}>🗳️ Ovoz berish</div>
            {initiatives.map(item => (
              <div key={item.id} style={{ padding: '14px 0', borderBottom: '1px solid rgba(128,128,128,0.1)' }}>
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>{item.title}</div>
                <div className="progress-bar" style={{ marginBottom: 8 }}>
                  <div className="progress-fill" style={{
                    width: `${(item.votes / item.totalVoters) * 100}%`,
                    background: item.voted ? '#16a34a' : '#2563eb'
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: muted }}>
                    {item.votes}/{item.totalVoters} ovoz ({Math.round((item.votes / item.totalVoters) * 100)}%)
                  </span>
                  <button
                    className={`btn btn-sm ${item.voted ? 'btn-outline' : 'btn-primary'}`}
                    disabled={item.voted}
                    onClick={() => vote(item.id)}
                    style={item.voted ? { opacity: 0.7 } : {}}
                  >
                    {item.voted ? '✅ Ovoz berildi' : '🗳️ Ovoz berish'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
