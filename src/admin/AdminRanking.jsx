import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

const gpaColor = (g) => {
  if (g >= 3.8) return '#16a34a';
  if (g >= 3.0) return '#c4973a';
  if (g >= 2.0) return '#d97706';
  return '#dc2626';
};

export default function AdminRanking() {
  const { getAllStudents, darkMode } = useApp();
  const [students, setStudents] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [yearFilter, setYearFilter] = useState('all');
  const [search,     setSearch]    = useState('');

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8f3eb';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  useEffect(() => {
    getAllStudents().then(data => {
      setStudents(data);
      setLoading(false);
    });
  }, []);

  // Filter + sort by GPA
  const filtered = students
    .filter(s => yearFilter === 'all' || String(s.year) === yearFilter)
    .filter(s =>
      !search ||
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.faculty?.toLowerCase().includes(search.toLowerCase()) ||
      s.group?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => (Number(b.gpa) || 0) - (Number(a.gpa) || 0))
    .map((s, i) => ({ ...s, rank: i + 1 }));

  const top3 = filtered.slice(0, 3);

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 60, color: muted }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>⏳</div>
      <div>Yuklanmoqda...</div>
    </div>
  );

  return (
    <div>
      {/* Stats */}
      <div className="resp-grid-4" style={{ marginBottom: 20 }}>
        {[
          { icon: '👥', label: 'Jami talaba',   value: students.length,                              col: '#c4973a', bg: '#fef3dc' },
          { icon: '🏆', label: "A'lochi (3.8+)", value: students.filter(s=>s.gpa>=3.8).length,       col: '#16a34a', bg: '#dcfce7' },
          { icon: '📊', label: "O'rtacha GPA",   value: students.length ? (students.reduce((s,t)=>s+(Number(t.gpa)||0),0)/students.length).toFixed(2) : '—', col: '#7c3aed', bg: '#f3e8ff' },
          { icon: '⚠️', label: 'Qarzdor',        value: students.filter(s=>(s.grades||[]).some(g=>g.hasDebt)).length, col: '#dc2626', bg: '#fee2e2' },
        ].map((s,i) => (
          <div key={i} style={{ background: s.bg, borderRadius: 12, padding: '16px 14px', display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ fontSize: 26 }}>{s.icon}</span>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: s.col }}>{s.value}</div>
              <div style={{ fontSize: 11, color: s.col, opacity: 0.8 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Top 3 podium */}
      {top3.length >= 3 && (
        <div style={{ background: 'linear-gradient(135deg,#c4973a,#d4a84b,#b8851e)', borderRadius: 16, padding: '20px 24px', marginBottom: 20, display:'flex', alignItems:'flex-end', justifyContent:'center', gap:16 }}>
          {/* 2-o'rin */}
          <div style={{ textAlign:'center', flex:1 }}>
            <div style={{ width:52,height:52,borderRadius:'50%',background:'rgba(255,255,255,0.25)',margin:'0 auto 8px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:700,color:'white' }}>
              {top3[1]?.name?.[0]}
            </div>
            <div style={{ color:'white',fontWeight:700,fontSize:13 }}>{top3[1]?.name?.split(' ')[0]}</div>
            <div style={{ color:'rgba(255,255,255,0.8)',fontSize:11 }}>{top3[1]?.gpa} GPA</div>
            <div style={{ marginTop:8,background:'rgba(255,255,255,0.2)',borderRadius:'8px 8px 0 0',padding:'10px 0',color:'white',fontWeight:800,fontSize:18 }}>🥈</div>
          </div>
          {/* 1-o'rin */}
          <div style={{ textAlign:'center', flex:1 }}>
            <div style={{ width:64,height:64,borderRadius:'50%',background:'rgba(255,255,255,0.35)',margin:'0 auto 8px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,fontWeight:800,color:'white',border:'3px solid rgba(255,255,255,0.6)' }}>
              {top3[0]?.name?.[0]}
            </div>
            <div style={{ color:'white',fontWeight:800,fontSize:14 }}>{top3[0]?.name?.split(' ')[0]}</div>
            <div style={{ color:'rgba(255,255,255,0.85)',fontSize:12 }}>{top3[0]?.gpa} GPA</div>
            <div style={{ marginTop:8,background:'rgba(255,255,255,0.25)',borderRadius:'8px 8px 0 0',padding:'14px 0',color:'white',fontWeight:800,fontSize:22 }}>🥇</div>
          </div>
          {/* 3-o'rin */}
          <div style={{ textAlign:'center', flex:1 }}>
            <div style={{ width:52,height:52,borderRadius:'50%',background:'rgba(255,255,255,0.25)',margin:'0 auto 8px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:700,color:'white' }}>
              {top3[2]?.name?.[0]}
            </div>
            <div style={{ color:'white',fontWeight:700,fontSize:13 }}>{top3[2]?.name?.split(' ')[0]}</div>
            <div style={{ color:'rgba(255,255,255,0.8)',fontSize:11 }}>{top3[2]?.gpa} GPA</div>
            <div style={{ marginTop:8,background:'rgba(255,255,255,0.2)',borderRadius:'8px 8px 0 0',padding:'8px 0',color:'white',fontWeight:800,fontSize:16 }}>🥉</div>
          </div>
        </div>
      )}

      {/* Filter + search */}
      <div style={{ display:'flex', gap:10, marginBottom:16, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ flex:1, display:'flex', alignItems:'center', gap:8, padding:'9px 14px', borderRadius:10, background:card, border:'1.5px solid rgba(128,128,128,0.15)' }}>
          <span>🔍</span>
          <input placeholder="Ism yoki guruh..." value={search} onChange={e=>setSearch(e.target.value)}
            style={{ border:'none', outline:'none', background:'transparent', color, fontSize:14, flex:1 }} />
        </div>
        <div style={{ display:'flex', gap:6 }}>
          {['all','1','2','3','4'].map(y => (
            <button key={y} onClick={()=>setYearFilter(y)}
              style={{ padding:'8px 14px', borderRadius:8, border:'none', cursor:'pointer', fontSize:13, fontWeight:600,
                background: yearFilter===y ? '#c4973a' : card,
                color: yearFilter===y ? 'white' : muted,
              }}>
              {y==='all'?'Barchasi':`${y}-kurs`}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background:card, borderRadius:12, overflow:'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding:40, textAlign:'center', color:muted }}>
            <div style={{ fontSize:40, marginBottom:8 }}>🏆</div>
            <div>Talabalar topilmadi</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
              <thead>
                <tr style={{ borderBottom:'2px solid rgba(196,151,58,0.15)' }}>
                  {["O'rin","Talaba","Guruh","Fakultet","Kurs","GPA","Holat"].map(h=>(
                    <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontWeight:600, fontSize:11, textTransform:'uppercase', color:muted, letterSpacing:'0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.uid} style={{ borderBottom:'1px solid rgba(128,128,128,0.07)', transition:'background 0.1s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(196,151,58,0.05)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <td style={{ padding:'14px 16px' }}>
                      <span style={{ fontWeight:700, fontSize:s.rank<=3?20:14, color:s.rank<=3?'#c4973a':muted }}>
                        {medals[s.rank] || `#${s.rank}`}
                      </span>
                    </td>
                    <td style={{ padding:'14px 16px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{ width:36,height:36,borderRadius:'50%',background:'linear-gradient(135deg,#c4973a,#d4a84b)',display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontWeight:700,fontSize:14,flexShrink:0 }}>
                          {s.name?.[0]||'?'}
                        </div>
                        <div>
                          <div style={{ fontWeight:600, color }}>{s.name}</div>
                          <div style={{ fontSize:11, color:muted }}>{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:'14px 16px' }}>
                      <span style={{ fontSize:12, fontWeight:600, color:'#c4973a', background:'#fef3dc', padding:'2px 8px', borderRadius:6 }}>
                        {s.group||'—'}
                      </span>
                    </td>
                    <td style={{ padding:'14px 16px', color, fontSize:13 }}>{s.faculty||'—'}</td>
                    <td style={{ padding:'14px 16px', color:muted, fontSize:13 }}>{s.year||'—'}-kurs</td>
                    <td style={{ padding:'14px 16px' }}>
                      <span style={{ fontWeight:800, fontSize:16, color:gpaColor(s.gpa||0) }}>
                        {s.gpa||'—'}
                      </span>
                    </td>
                    <td style={{ padding:'14px 16px' }}>
                      {(s.grades||[]).some(g=>g.hasDebt)
                        ? <span style={{ background:'#fee2e2',color:'#991b1b',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600 }}>Qarzdorlik</span>
                        : s.gpa>=3.8
                          ? <span style={{ background:'#fef3dc',color:'#c4973a',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600 }}>⭐ A'lochi</span>
                          : <span style={{ background:'#dcfce7',color:'#15803d',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600 }}>Yaxshi</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
