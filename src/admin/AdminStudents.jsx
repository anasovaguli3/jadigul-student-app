import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getCurriculum } from './AdminCurriculum';

const letterGrade = (g) => {
  if (g >= 91) return 'A';
  if (g >= 86) return 'A-';
  if (g >= 81) return 'B+';
  if (g >= 76) return 'B';
  if (g >= 71) return 'B-';
  if (g >= 66) return 'C+';
  if (g >= 61) return 'C';
  if (g >= 55) return 'D';
  if (g > 0)   return 'F';
  return '—';
};
const gradeColor = (g) => {
  if (g >= 86) return '#16a34a';
  if (g >= 71) return '#2563eb';
  if (g >= 55) return '#d97706';
  if (g > 0)   return '#dc2626';
  return '#94a3b8';
};

export default function AdminStudents() {
  const { getAllStudents, updateStudent, darkMode } = useApp();
  const [students,   setStudents]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [selected,   setSelected]   = useState(null);
  const [editTab,    setEditTab]    = useState('info'); // 'info' | 'grades'
  const [search,     setSearch]     = useState('');
  const [saved,      setSaved]      = useState(false);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Firestore dan talabalarni yuklash
  const loadStudents = async () => {
    setLoading(true);
    const data = await getAllStudents();
    setStudents(data);
    setLoading(false);
  };

  useEffect(() => { loadStudents(); }, []);

  const filtered = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId?.toLowerCase().includes(search.toLowerCase()) ||
    s.group?.toLowerCase().includes(search.toLowerCase())
  );

  const openStudent = (s, tab = 'info') => {
    const curriculum = getCurriculum();
    const yearSubjects = curriculum[s.year] || curriculum[1] || [];
    const grades = yearSubjects.map(subj => {
      const existing = (s.grades || []).find(g => g.subject === subj.name);
      return existing
        ? { ...existing, credits: existing.credits || subj.credits }
        : { subject: subj.name, credits: subj.credits, grade: 0, attendance: 0, hasDebt: false };
    });
    setSelected({ ...s, grades });
    setEditTab(tab);
    setSaved(false);
  };

  const setField = (key, val) =>
    setSelected(prev => ({ ...prev, [key]: val }));

  const setGrade = (idx, key, val) =>
    setSelected(prev => {
      const grades = [...prev.grades];
      grades[idx] = { ...grades[idx], [key]: val };
      if (key === 'grade') grades[idx].hasDebt = Number(val) > 0 && Number(val) < 55;
      return { ...prev, grades };
    });

  const calcGPA = (grades) => {
    const valid = grades.filter(g => g.grade > 0);
    if (!valid.length) return 0;
    return (valid.reduce((s, g) => s + g.grade / 25, 0) / valid.length).toFixed(2);
  };

  const handleSave = async () => {
    const gpa     = calcGPA(selected.grades);
    const credits = selected.grades.reduce((s, g) => s + Number(g.credits || 0), 0);
    const updates = { ...selected, gpa: Number(gpa), credits };
    delete updates.uid; // uid ni Firestore fieldiga yubormaymiz
    await updateStudent(selected.uid, updates);
    await loadStudents();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleYearChange = (newYear) => {
    const curriculum = getCurriculum();
    const yearSubjects = curriculum[newYear] || curriculum[1] || [];
    const grades = yearSubjects.map(subj => {
      const existing = (selected.grades || []).find(g => g.subject === subj.name);
      return existing
        ? { ...existing, credits: existing.credits || subj.credits }
        : { subject: subj.name, credits: subj.credits, grade: 0, attendance: 0, hasDebt: false };
    });
    setSelected(prev => ({ ...prev, year: Number(newYear), grades }));
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 60, color: muted }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>⏳</div>
      <div>Talabalar yuklanmoqda...</div>
    </div>
  );

  return (
    <div>
      {/* Search */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, background: card, border: '1.5px solid rgba(128,128,128,0.2)' }}>
          <span>🔍</span>
          <input
            placeholder="Ism, email, ID yoki guruh..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', background: 'transparent', color, fontSize: 14, flex: 1 }}
          />
        </div>
        <div style={{ background: card, padding: '10px 16px', borderRadius: 10, color: muted, fontSize: 13 }}>
          Jami: <strong style={{ color }}>{students.length}</strong> talaba
        </div>
        <button onClick={loadStudents}
          style={{ padding: '10px 16px', borderRadius: 10, background: card, color, border: '1.5px solid rgba(128,128,128,0.2)', cursor: 'pointer', fontSize: 13 }}>
          🔄 Yangilash
        </button>
      </div>

      {!selected ? (
        <div style={{ background: card, borderRadius: 12, overflow: 'hidden' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: muted }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>👥</div>
              <div>Hali ro'yxatdan o'tgan talaba yo'q</div>
            </div>
          ) : (
            <div className="table-wrap"><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(128,128,128,0.1)' }}>
                  {['Talaba','ID / Guruh','Fakultet','Kurs','GPA','Kredit','Holat',''].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: 12, textTransform: 'uppercase', color: muted }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.uid} style={{ borderBottom: '1px solid rgba(128,128,128,0.08)', cursor: 'pointer' }}
                    onClick={() => openStudent(s)}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                          {s.name?.[0] || '?'}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color }}>{s.name}</div>
                          <div style={{ fontSize: 12, color: muted }}>{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontSize: 12, color: muted }}>{s.studentId}</div>
                      {s.group && <div style={{ fontSize: 12, fontWeight: 600, color: '#2563eb', marginTop: 2 }}>👥 {s.group}</div>}
                    </td>
                    <td style={{ padding: '14px 16px', color }}>{s.faculty}</td>
                    <td style={{ padding: '14px 16px', color }}>{s.year}-kurs</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontWeight: 700, color: s.gpa >= 3.5 ? '#16a34a' : s.gpa >= 2.5 ? '#d97706' : '#dc2626' }}>
                        {s.gpa || '—'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color }}>{s.credits || 0}</td>
                    <td style={{ padding: '14px 16px' }}>
                      {(s.grades || []).some(g => g.hasDebt)
                        ? <span style={{ background: '#fee2e2', color: '#991b1b', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Qarzdorlik</span>
                        : <span style={{ background: '#dcfce7', color: '#15803d', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Yaxshi</span>}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={e => { e.stopPropagation(); openStudent(s, 'info'); }}
                          style={{ padding: '5px 10px', borderRadius: 6, background: '#dbeafe', color: '#1e40af', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                          ✏️
                        </button>
                        <button
                          onClick={e => { e.stopPropagation(); openStudent(s, 'grades'); }}
                          style={{ padding: '5px 10px', borderRadius: 6, background: '#dcfce7', color: '#15803d', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                          📊 Baholar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          )}
        </div>
      ) : (
        <div>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
            <button onClick={() => setSelected(null)}
              style={{ padding: '8px 16px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: card, color, cursor: 'pointer', fontSize: 13 }}>
              ← Orqaga
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16 }}>
                {selected.name?.[0]}
              </div>
              <div>
                <div style={{ fontWeight: 700, color, fontSize: 15 }}>{selected.name}</div>
                <div style={{ fontSize: 12, color: muted }}>{selected.faculty} • {selected.year}-kurs • {selected.group}</div>
              </div>
            </div>
          </div>

          {saved && (
            <div style={{ background: '#dcfce7', color: '#15803d', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 500 }}>
              ✅ Saqlandi! Talaba profiliga darhol ta'sir qildi.
            </div>
          )}

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid rgba(128,128,128,0.1)', flexWrap: 'wrap' }}>
            {[
              { key: 'info',   label: '👤 Shaxsiy ma\'lumotlar' },
              { key: 'grades', label: `📊 Baholar va GPA  (${selected.grades.filter(g => g.grade > 0).length}/${selected.grades.length} kiritilgan)` },
            ].map(tb => (
              <button key={tb.key} onClick={() => setEditTab(tb.key)}
                style={{
                  padding: '10px 18px', fontSize: 14, fontWeight: 500, cursor: 'pointer',
                  border: 'none', background: 'none',
                  borderBottom: editTab === tb.key ? '2.5px solid #2563eb' : '2.5px solid transparent',
                  color: editTab === tb.key ? '#2563eb' : muted,
                  marginBottom: -2,
                }}>
                {tb.label}
              </button>
            ))}
          </div>

          {/* ── TAB 1: Shaxsiy ma'lumotlar ── */}
          {editTab === 'info' && (
            <div style={{ background: card, borderRadius: 12, padding: 20, maxWidth: 560 }}>
              {[
                { label: 'Ism Familiya', key: 'name' },
                { label: 'Email',        key: 'email',     disabled: true },
                { label: 'Telefon',      key: 'phone' },
                { label: 'Talaba ID',    key: 'studentId' },
                { label: 'Guruh raqami', key: 'group' },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: muted, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.label}</label>
                  <input
                    value={selected[f.key] || ''}
                    onChange={e => !f.disabled && setField(f.key, e.target.value)}
                    disabled={f.disabled}
                    placeholder={f.key === 'group' ? '24-403' : ''}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: f.disabled ? sub : 'transparent', color, fontSize: 14, outline: 'none' }}
                  />
                </div>
              ))}

              <div className="resp-grid-2" style={{ gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: muted, marginBottom: 5, textTransform: 'uppercase' }}>Fakultet</label>
                  <select value={selected.faculty || ''} onChange={e => setField('faculty', e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: 'transparent', color, fontSize: 14 }}>
                    {['Kompyuter Fanlari','Axborot Tizimlari','Elektron Tijorat','Telekommunikatsiya',"Sun'iy Intellekt",'Kiberxavfsizlik'].map(f => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: muted, marginBottom: 5, textTransform: 'uppercase' }}>Kurs</label>
                  <select value={selected.year || 1} onChange={e => handleYearChange(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: 'transparent', color, fontSize: 14 }}>
                    {[1,2,3,4].map(y => <option key={y} value={y}>{y}-kurs</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB 2: Baholar ── */}
          {editTab === 'grades' && (
            <div>
              {/* GPA summary */}
              <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                {[
                  { icon: '🎯', label: 'GPA',         value: calcGPA(selected.grades),                                         col: '#2563eb', bg: '#dbeafe' },
                  { icon: '📚', label: 'Jami kredit',  value: selected.grades.reduce((s,g) => s + Number(g.credits||0), 0),     col: '#16a34a', bg: '#dcfce7' },
                  { icon: '✅', label: 'Kiritilgan',   value: `${selected.grades.filter(g=>g.grade>0).length} ta fan`,          col: '#7c3aed', bg: '#ede9fe' },
                  { icon: '⚠️', label: 'Qarzdorlik',  value: `${selected.grades.filter(g=>g.hasDebt).length} ta fan`,          col: '#dc2626', bg: '#fee2e2' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: s.bg, borderRadius: 10, padding: '10px 16px', flex: 1, minWidth: 120 }}>
                    <span style={{ fontSize: 22 }}>{s.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 18, color: s.col }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: s.col, opacity: 0.8 }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Ball shkala eslatmasi */}
              <div style={{ background: card, borderRadius: 10, padding: '10px 16px', marginBottom: 16, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: muted, fontWeight: 600 }}>Ball shkala:</span>
                {[
                  { range: '91–100', letter: 'A',  col: '#16a34a' },
                  { range: '81–90',  letter: 'B+', col: '#2563eb' },
                  { range: '71–80',  letter: 'B',  col: '#2563eb' },
                  { range: '55–70',  letter: 'C/D',col: '#d97706' },
                  { range: '0–54',   letter: 'F ⚠️', col: '#dc2626' },
                ].map(s => (
                  <span key={s.range} style={{ fontSize: 11, fontWeight: 600, color: s.col, background: `${s.col}15`, padding: '2px 8px', borderRadius: 6 }}>
                    {s.range} = {s.letter}
                  </span>
                ))}
              </div>

              {selected.grades.length === 0 ? (
                <div style={{ background: card, borderRadius: 12, padding: '40px 20px', textAlign: 'center', color: muted }}>
                  <div style={{ fontSize: 40, marginBottom: 10 }}>📚</div>
                  <div style={{ fontWeight: 600, color, fontSize: 15 }}>Fanlar topilmadi</div>
                  <div style={{ fontSize: 13, marginTop: 8 }}>
                    Avval <strong>"Dastur"</strong> bo'limiga {selected.year}-kurs fanlarini qo'shing
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {selected.grades.map((g, i) => (
                    <div key={g.subject} style={{
                      background: card, borderRadius: 12, padding: '14px 16px',
                      borderLeft: `4px solid ${g.hasDebt ? '#dc2626' : g.grade > 0 ? '#16a34a' : '#94a3b8'}`,
                      display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
                    }}>
                      {/* Fan nomi */}
                      <div style={{ flex: 1, minWidth: 140 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color }}>{g.subject}</div>
                        {g.hasDebt && <div style={{ fontSize: 11, color: '#dc2626', fontWeight: 600, marginTop: 2 }}>⚠️ Qarzdorlik</div>}
                      </div>

                      {/* Ball input */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 10, color: muted, marginBottom: 4, fontWeight: 600 }}>BALL</div>
                        <input
                          type="number" min="0" max="100"
                          value={g.grade}
                          onChange={e => setGrade(i, 'grade', Number(e.target.value))}
                          style={{ width: 64, padding: '7px 8px', borderRadius: 8, border: `2px solid ${gradeColor(g.grade)}`, background: 'transparent', color, fontSize: 15, fontWeight: 700, textAlign: 'center', outline: 'none' }}
                        />
                      </div>

                      {/* Harf bahosi */}
                      <div style={{ textAlign: 'center', minWidth: 36 }}>
                        <div style={{ fontSize: 10, color: muted, marginBottom: 4, fontWeight: 600 }}>BAHO</div>
                        <div style={{ fontSize: 18, fontWeight: 700, color: gradeColor(g.grade) }}>
                          {letterGrade(g.grade)}
                        </div>
                      </div>

                      {/* Kredit */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 10, color: muted, marginBottom: 4, fontWeight: 600 }}>KREDIT</div>
                        <input
                          type="number" min="0" max="10"
                          value={g.credits}
                          onChange={e => setGrade(i, 'credits', Number(e.target.value))}
                          style={{ width: 52, padding: '7px 8px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.25)', background: 'transparent', color, fontSize: 14, textAlign: 'center', outline: 'none' }}
                        />
                      </div>

                      {/* Davomad */}
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 10, color: muted, marginBottom: 4, fontWeight: 600 }}>DAVOMAD %</div>
                        <input
                          type="number" min="0" max="100"
                          value={g.attendance}
                          onChange={e => setGrade(i, 'attendance', Number(e.target.value))}
                          style={{ width: 64, padding: '7px 8px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.25)', background: 'transparent', color, fontSize: 14, textAlign: 'center', outline: 'none' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Save button */}
          <button onClick={handleSave}
            style={{ marginTop: 20, padding: '12px 36px', borderRadius: 10, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            💾 Saqlash
          </button>
        </div>
      )}
    </div>
  );
}
