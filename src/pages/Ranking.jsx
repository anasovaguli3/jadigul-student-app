import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

const gpaColor = (g) => {
  if (g >= 3.8) return '#16a34a';
  if (g >= 3.0) return '#c4973a';
  if (g >= 2.0) return '#d97706';
  return '#dc2626';
};

export default function Ranking() {
  const { t, darkMode, user, getAllStudents } = useApp();
  const [allStudents, setAllStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [yearFilter, setYearFilter] = useState('all');
  const [search, setSearch] = useState('');

  const card      = darkMode ? '#1e293b' : '#ffffff';
  const color     = darkMode ? '#e2e8f0' : '#1e293b';
  const muted     = darkMode ? '#94a3b8' : '#64748b';
  const highlight = darkMode ? 'rgba(196,151,58,0.15)' : '#fef3dc';

  useEffect(() => {
    getAllStudents().then(data => {
      setAllStudents(data);
      setLoading(false);
    });
  }, []);

  // Filter + sort by GPA
  const filtered = allStudents
    .filter(s => yearFilter === 'all' || String(s.year) === yearFilter)
    .filter(s =>
      !search ||
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.faculty?.toLowerCase().includes(search.toLowerCase()) ||
      s.group?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => (Number(b.gpa) || 0) - (Number(a.gpa) || 0))
    .map((s, i) => ({ ...s, rank: i + 1 }));

  const myEntry = filtered.find(s => s.uid === user?.uid);

  if (loading) return (
    <div className="page-container" style={{ textAlign: 'center', padding: 60, color: muted }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>⏳</div>
      <div>Yuklanmoqda...</div>
    </div>
  );

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.ranking}</h1>
      <p style={{ color: muted, fontSize: 14, marginBottom: 20 }}>
        2024/2025 o'quv yili — Umumiy reyting
      </p>

      {/* Search + year filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 10, background: card, border: '1.5px solid rgba(128,128,128,0.15)' }}>
          <span>🔍</span>
          <input
            placeholder="Ism yoki guruh..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', background: 'transparent', color, fontSize: 14, flex: 1 }}
          />
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['all', '1', '2', '3', '4'].map(y => (
            <button key={y} onClick={() => setYearFilter(y)}
              style={{
                padding: '8px 13px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                background: yearFilter === y ? '#c4973a' : card,
                color: yearFilter === y ? 'white' : muted,
              }}>
              {y === 'all' ? 'Barchasi' : `${y}-kurs`}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ background: card, color, padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: muted }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🏆</div>
            <div>Talabalar topilmadi</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(196,151,58,0.15)' }}>
                  {["O'rin", "Talaba", "Guruh", "Kurs", "GPA"].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', color: muted, letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => {
                  const isMe = s.uid === user?.uid;
                  return (
                    <tr key={s.uid || s.rank}
                      style={{ background: isMe ? highlight : 'transparent', borderBottom: '1px solid rgba(128,128,128,0.07)', fontWeight: isMe ? 700 : 400, transition: 'background 0.1s' }}
                      onMouseEnter={e => { if (!isMe) e.currentTarget.style.background = 'rgba(196,151,58,0.05)'; }}
                      onMouseLeave={e => { if (!isMe) e.currentTarget.style.background = 'transparent'; }}>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ fontWeight: 700, fontSize: s.rank <= 3 ? 20 : 14, color: s.rank <= 3 ? '#c4973a' : muted }}>
                          {medals[s.rank] || `#${s.rank}`}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: '50%',
                            background: isMe ? 'linear-gradient(135deg,#c4973a,#d4a84b)' : 'linear-gradient(135deg,#94a3b8,#64748b)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white', fontWeight: 700, fontSize: 13, flexShrink: 0,
                          }}>
                            {s.name?.[0] || '?'}
                          </div>
                          <div>
                            <div style={{ fontWeight: isMe ? 700 : 500, fontSize: 14, color }}>
                              {s.name}
                              {isMe && (
                                <span style={{ marginLeft: 6, fontSize: 11, color: '#c4973a', background: '#fef3dc', padding: '2px 7px', borderRadius: 10, fontWeight: 700 }}>SIZ</span>
                              )}
                            </div>
                            <div style={{ fontSize: 11, color: muted }}>{s.faculty}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#c4973a', background: '#fef3dc', padding: '2px 8px', borderRadius: 6 }}>
                          {s.group || '—'}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', color: muted, fontSize: 13 }}>{s.year || '—'}-kurs</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ fontWeight: 800, fontSize: 16, color: gpaColor(Number(s.gpa) || 0) }}>
                          {s.gpa || '—'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Sizning o'rningiz */}
      {myEntry && (
        <div style={{
          background: 'linear-gradient(135deg, #c4973a 0%, #d4a84b 50%, #b8851e 100%)',
          borderRadius: 16, padding: '20px 24px', marginTop: 16,
          boxShadow: '0 8px 24px rgba(196,151,58,0.35)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 4 }}>Sizning o'rningiz</div>
            <div style={{ fontWeight: 800, fontSize: 18, color: 'white' }}>
              {medals[myEntry.rank] || `#${myEntry.rank}`} {myEntry.name}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 4 }}>
              {myEntry.faculty} • {myEntry.year}-kurs
              {myEntry.group ? ` • ${myEntry.group}` : ''}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: 'white' }}>{myEntry.gpa || '—'}</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>GPA</div>
          </div>
        </div>
      )}
    </div>
  );
}
