import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { newsData as mockNews } from '../data/mockData';

const categories = ['all','event','academic','finance','library','sports'];
const catLabels  = { all:'Barchasi', event:'Tadbirlar', academic:'Akademik', finance:'Moliya', library:'Kutubxona', sports:'Sport' };
const catIcons   = { event:'🎉', academic:'📚', finance:'💰', library:'📖', sports:'⚽' };

export default function News() {
  const { t, darkMode } = useApp();
  const [allNews,   setAllNews]   = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [selected,  setSelected]  = useState(null);
  const [filter,    setFilter]    = useState('all');

  const card = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Firestore dan real-time yangiliklar; bo'sh bo'lsa mockData ishlatiladi
  useEffect(() => {
    const q = query(collection(db, 'news'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, snap => {
      if (snap.empty) {
        setAllNews(mockNews); // Firestore bo'sh bo'lsa default ma'lumotlar
      } else {
        setAllNews(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const filtered = filter === 'all' ? allNews : allNews.filter(n => n.category === filter);

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.news}</h1>

      {/* Filter tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
        {categories.map(c => (
          <button key={c}
            className={`btn btn-sm ${filter === c ? 'btn-primary' : ''}`}
            style={filter !== c ? { background:card, color, border:'1.5px solid rgba(128,128,128,0.2)' } : {}}
            onClick={() => setFilter(c)}>
            {catIcons[c] || '📌'} {catLabels[c]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="card" style={{ background:card, color, textAlign:'center', padding:40 }}>
          <div style={{ fontSize:32, marginBottom:8 }}>⏳</div>
          <div style={{ color:muted }}>Yuklanmoqda...</div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ background:card, color, textAlign:'center', padding:40 }}>
          <div style={{ fontSize:40, marginBottom:8 }}>📰</div>
          <div style={{ color:muted }}>Yangiliklar yo'q</div>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {filtered.map(n => (
            <div key={n.id} className="card"
              style={{ background:card, color, cursor:'pointer', transition:'transform 0.1s' }}
              onClick={() => setSelected(n)}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <span style={{ fontSize:20 }}>{catIcons[n.category]||'📌'}</span>
                  <span className="badge badge-gray" style={{ fontSize:11 }}>{catLabels[n.category]}</span>
                  {n.important && <span className="badge badge-danger" style={{ fontSize:11 }}>🔔 Muhim</span>}
                </div>
                <span style={{ fontSize:12, color:muted }}>{n.date}</span>
              </div>
              <h3 style={{ fontSize:15, fontWeight:700, marginBottom:6 }}>{n.title}</h3>
              <p style={{ fontSize:13, color:muted, lineHeight:1.5 }}>{n.body.slice(0,100)}...</p>
              <div style={{ marginTop:10, fontSize:12, color:'#2563eb' }}>Batafsil o'qish →</div>
            </div>
          ))}
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:300, padding:20 }}
          onClick={() => setSelected(null)}>
          <div className="card"
            style={{ background:card, color, width:560, maxWidth:'90vw', margin:0, maxHeight:'80vh', overflowY:'auto' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
              <div style={{ display:'flex', gap:8 }}>
                <span className="badge badge-gray">{catLabels[selected.category]}</span>
                {selected.important && <span className="badge badge-danger">🔔 Muhim</span>}
              </div>
              <button onClick={() => setSelected(null)} style={{ background:'none', border:'none', fontSize:20, cursor:'pointer', color:muted }}>✕</button>
            </div>
            <h2 style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>{selected.title}</h2>
            <p style={{ fontSize:12, color:muted, marginBottom:16 }}>📅 {selected.date}</p>
            <p style={{ fontSize:14, lineHeight:1.7, color }}>{selected.body}</p>
          </div>
        </div>
      )}
    </div>
  );
}
