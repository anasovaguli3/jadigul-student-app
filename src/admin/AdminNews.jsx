import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  collection, addDoc, deleteDoc, doc,
  onSnapshot, updateDoc, orderBy, query,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { newsData as mockNews } from '../data/mockData';

const categories = ['event','academic','finance','library','sports'];
const catLabels  = { event:'Tadbirlar', academic:'Akademik', finance:'Moliya', library:'Kutubxona', sports:'Sport' };
const catIcons   = { event:'🎉', academic:'📚', finance:'💰', library:'📖', sports:'⚽' };

export default function AdminNews() {
  const { darkMode } = useApp();
  const [news,    setNews]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [form,    setForm]    = useState({ title:'', body:'', category:'event', important:false });
  const [adding,  setAdding]  = useState(false);
  const [seeding, setSeeding] = useState(false);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Real-time Firestore
  useEffect(() => {
    const q = query(collection(db, 'news'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, snap => {
      setNews(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  // Default mockNews ni Firestore ga ko'chirish (bir marta)
  const seedNews = async () => {
    setSeeding(true);
    for (const n of mockNews) {
      await addDoc(collection(db, 'news'), {
        title: n.title, body: n.body, category: n.category,
        important: n.important, date: n.date,
      });
    }
    setSeeding(false);
  };

  const add = async () => {
    if (!form.title.trim() || !form.body.trim()) return;
    await addDoc(collection(db, 'news'), {
      ...form,
      date: new Date().toISOString().slice(0, 10),
    });
    setForm({ title:'', body:'', category:'event', important:false });
    setAdding(false);
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, 'news', id));
  };

  const toggleImportant = async (id, current) => {
    await updateDoc(doc(db, 'news', id), { important: !current });
  };

  const inputStyle = {
    width: '100%', padding: '9px 12px', borderRadius: 8,
    border: '1.5px solid rgba(128,128,128,0.2)',
    background: 'transparent', color, fontSize: 14, outline: 'none',
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ color, fontWeight: 600 }}>Jami: {news.length} ta yangilik</div>
        <div style={{ display: 'flex', gap: 10 }}>
          {news.length === 0 && !loading && (
            <button onClick={seedNews} disabled={seeding}
              style={{ padding: '9px 16px', borderRadius: 8, background: '#fef9c3', color: '#854d0e', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
              {seeding ? '⏳...' : '📥 Default yangiliklar qo\'shish'}
            </button>
          )}
          <button onClick={() => setAdding(!adding)}
            style={{ padding: '9px 20px', borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
            {adding ? '✕ Yopish' : '+ Yangilik qo\'shish'}
          </button>
        </div>
      </div>

      {/* Add form */}
      {adding && (
        <div style={{ background: card, borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>SARLAVHA</label>
            <input value={form.title} onChange={e => setForm(p=>({...p,title:e.target.value}))} style={inputStyle} placeholder="Yangilik sarlavhasi..." />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>MATN</label>
            <textarea value={form.body} onChange={e => setForm(p=>({...p,body:e.target.value}))} rows={4}
              style={{ ...inputStyle, resize:'vertical' }} placeholder="Yangilik matni..." />
          </div>
          <div className="resp-grid-2" style={{ gap:12, marginBottom:12 }}>
            <div>
              <label style={{ fontSize:12, color:muted, display:'block', marginBottom:4 }}>KATEGORIYA</label>
              <select value={form.category} onChange={e => setForm(p=>({...p,category:e.target.value}))} style={inputStyle}>
                {categories.map(c => <option key={c} value={c}>{catIcons[c]} {catLabels[c]}</option>)}
              </select>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:10, paddingTop:20 }}>
              <input type="checkbox" id="imp" checked={form.important} onChange={e => setForm(p=>({...p,important:e.target.checked}))} style={{ width:18, height:18 }} />
              <label htmlFor="imp" style={{ color, fontSize:14, cursor:'pointer' }}>🔔 Muhim yangilik</label>
            </div>
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <button onClick={add}
              style={{ padding:'9px 24px', borderRadius:8, background:'#2563eb', color:'white', border:'none', cursor:'pointer', fontWeight:600 }}>
              ✅ Qo'shish
            </button>
            <button onClick={() => setAdding(false)}
              style={{ padding:'9px 20px', borderRadius:8, background:'transparent', color, border:'1.5px solid rgba(128,128,128,0.2)', cursor:'pointer' }}>
              Bekor
            </button>
          </div>
        </div>
      )}

      {/* News list */}
      {loading ? (
        <div style={{ textAlign:'center', padding:60, color:muted }}>
          <div style={{ fontSize:36, marginBottom:12 }}>⏳</div>
          <div>Yuklanmoqda...</div>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {news.map(n => (
            <div key={n.id} style={{ background:card, borderRadius:12, padding:'16px 20px', display:'flex', alignItems:'flex-start', gap:16 }}>
              <div style={{ fontSize:24, flexShrink:0 }}>{catIcons[n.category]||'📌'}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', gap:8, marginBottom:6, flexWrap:'wrap' }}>
                  <span style={{ fontSize:11, fontWeight:600, background:sub, color:muted, padding:'2px 8px', borderRadius:10 }}>{catLabels[n.category]}</span>
                  {n.important && <span style={{ fontSize:11, fontWeight:600, background:'#fee2e2', color:'#991b1b', padding:'2px 8px', borderRadius:10 }}>🔔 Muhim</span>}
                  <span style={{ fontSize:11, color:muted }}>{n.date}</span>
                </div>
                <div style={{ fontWeight:700, color, fontSize:14, marginBottom:4 }}>{n.title}</div>
                <div style={{ fontSize:13, color:muted, lineHeight:1.5 }}>{n.body.slice(0,120)}{n.body.length>120?'...':''}</div>
              </div>
              <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                <button onClick={() => toggleImportant(n.id, n.important)}
                  style={{ padding:'5px 10px', borderRadius:6, background: n.important?'#fee2e2':'#dcfce7', color: n.important?'#991b1b':'#15803d', border:'none', cursor:'pointer', fontSize:12 }}>
                  {n.important ? '🔕 Oddiy' : '🔔 Muhim'}
                </button>
                <button onClick={() => remove(n.id)}
                  style={{ padding:'5px 12px', borderRadius:6, background:'#fee2e2', color:'#991b1b', border:'none', cursor:'pointer', fontSize:12, fontWeight:600 }}>
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
