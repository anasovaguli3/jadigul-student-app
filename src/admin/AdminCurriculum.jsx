import { useState } from 'react';
import { useApp } from '../context/AppContext';

export const CURRICULUM_KEY = 'campus_curriculum';

const defaultCurriculum = {
  1: [
    { id: 1, name: 'Matematik Tahlil', credits: 5, type: 'majburiy' },
    { id: 2, name: 'Dasturlash asoslari', credits: 4, type: 'majburiy' },
    { id: 3, name: 'Ingliz tili', credits: 3, type: 'majburiy' },
    { id: 4, name: 'Fizika', credits: 4, type: 'majburiy' },
    { id: 5, name: 'Mantiq', credits: 3, type: 'tanlov' },
  ],
  2: [
    { id: 6,  name: 'Algoritmlar', credits: 5, type: 'majburiy' },
    { id: 7,  name: "Ma'lumotlar bazasi", credits: 4, type: 'majburiy' },
    { id: 8,  name: 'Matematik Tahlil II', credits: 4, type: 'majburiy' },
    { id: 9,  name: 'Kompyuter tarmoqlari', credits: 3, type: 'majburiy' },
    { id: 10, name: 'Ingliz tili II', credits: 2, type: 'majburiy' },
    { id: 11, name: 'Veb-dasturlash', credits: 3, type: 'tanlov' },
  ],
  3: [
    { id: 12, name: 'Operatsion tizimlar', credits: 4, type: 'majburiy' },
    { id: 13, name: 'Dasturiy injiniring', credits: 5, type: 'majburiy' },
    { id: 14, name: 'Sun\'iy intellekt asoslari', credits: 4, type: 'majburiy' },
    { id: 15, name: 'Kiberxavfsizlik', credits: 3, type: 'majburiy' },
    { id: 16, name: 'Mobil dasturlash', credits: 3, type: 'tanlov' },
    { id: 17, name: 'Bulut hisoblash', credits: 3, type: 'tanlov' },
  ],
  4: [
    { id: 18, name: 'Bitiruv loyihasi', credits: 8, type: 'majburiy' },
    { id: 19, name: 'Ilmiy tadqiqot usullari', credits: 4, type: 'majburiy' },
    { id: 20, name: 'Katta ma\'lumotlar', credits: 4, type: 'tanlov' },
    { id: 21, name: 'Blockchain texnologiyalari', credits: 3, type: 'tanlov' },
  ],
};

export const getCurriculum = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CURRICULUM_KEY));
    // Har bir yil uchun massiv bo'lishi kerak
    if (saved && saved[1] && saved[2] && saved[3] && saved[4]) return saved;
  } catch {}
  return defaultCurriculum;
};

const saveCurriculum = (c) => localStorage.setItem(CURRICULUM_KEY, JSON.stringify(c));

const YEARS = [1, 2, 3, 4];
const TYPES = ['majburiy', 'tanlov'];
const typeColors = {
  majburiy: { bg: '#dbeafe', color: '#1e40af', label: 'Majburiy' },
  tanlov:   { bg: '#f3e8ff', color: '#7c3aed', label: 'Tanlov' },
};

const emptySubject = { name: '', credits: 3, type: 'majburiy' };

export default function AdminCurriculum() {
  const { darkMode } = useApp();
  const [curriculum, setCurriculum] = useState(getCurriculum());
  const [activeYear, setActiveYear] = useState(1);
  const [adding, setAdding] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptySubject);
  const [saved, setSaved] = useState(false);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const subjects = curriculum[activeYear] || [];

  const openAdd = () => {
    setForm(emptySubject);
    setEditId(null);
    setAdding(true);
  };

  const openEdit = (subj) => {
    setForm({ name: subj.name, credits: subj.credits, type: subj.type });
    setEditId(subj.id);
    setAdding(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    const yearSubjects = [...(curriculum[activeYear] || [])];
    let updated;
    if (editId !== null) {
      updated = yearSubjects.map(s => s.id === editId ? { ...s, ...form } : s);
    } else {
      updated = [...yearSubjects, { ...form, id: Date.now() }];
    }
    const next = { ...curriculum, [activeYear]: updated };
    setCurriculum(next);
    saveCurriculum(next);
    setAdding(false);
    setEditId(null);
    flash();
  };

  const remove = (id) => {
    const updated = (curriculum[activeYear] || []).filter(s => s.id !== id);
    const next = { ...curriculum, [activeYear]: updated };
    setCurriculum(next);
    saveCurriculum(next);
  };

  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const totalCredits = subjects.reduce((s, x) => s + Number(x.credits || 0), 0);

  const inputStyle = {
    width: '100%', padding: '9px 12px', borderRadius: 8,
    border: '1.5px solid rgba(128,128,128,0.2)',
    background: 'transparent', color, fontSize: 14, outline: 'none',
  };

  return (
    <div>
      {saved && (
        <div style={{ background: '#dcfce7', color: '#15803d', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 500 }}>
          ✅ O'zgarishlar saqlandi!
        </div>
      )}

      {/* Year tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        {YEARS.map(y => {
          const count = (curriculum[y] || []).length;
          const credits = (curriculum[y] || []).reduce((s, x) => s + Number(x.credits || 0), 0);
          return (
            <button key={y} onClick={() => { setActiveYear(y); setAdding(false); }}
              style={{
                padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
                fontWeight: 600, fontSize: 14, textAlign: 'left',
                background: activeYear === y ? '#2563eb' : card,
                color: activeYear === y ? 'white' : color,
                boxShadow: activeYear === y ? '0 2px 8px rgba(37,99,235,0.3)' : 'none',
              }}>
              <div>{y}-kurs</div>
              <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.8, marginTop: 2 }}>
                {count} fan • {credits} kredit
              </div>
            </button>
          );
        })}
        <button onClick={openAdd}
          style={{ marginLeft: 'auto', padding: '10px 20px', borderRadius: 10, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
          + Fan qo'shish
        </button>
      </div>

      {/* Stats strip */}
      <div className="resp-grid-3" style={{ gap: 10, marginBottom: 20 }}>
        {[
          { label: 'Jami fanlar', value: subjects.length, icon: '📚', col: '#2563eb', bg: '#dbeafe' },
          { label: 'Majburiy', value: subjects.filter(s => s.type === 'majburiy').length, icon: '📌', col: '#7c3aed', bg: '#f3e8ff' },
          { label: 'Jami kredit', value: totalCredits, icon: '⭐', col: '#16a34a', bg: '#dcfce7' },
        ].map(s => (
          <div key={s.label} style={{ background: card, borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: s.col }}>{s.value}</div>
              <div style={{ fontSize: 12, color: muted }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit form */}
      {adding && (
        <div style={{ background: card, borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color, marginBottom: 16 }}>
            {editId !== null ? '✏️ Fanni tahrirlash' : `📚 ${activeYear}-kursga yangi fan`}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>FAN NOMI</label>
              <input
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                style={inputStyle}
                placeholder="Matematik Tahlil"
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>KREDIT</label>
              <input
                type="number" min="1" max="10"
                value={form.credits}
                onChange={e => setForm(p => ({ ...p, credits: Number(e.target.value) }))}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>TURI</label>
              <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} style={inputStyle}>
                {TYPES.map(t => <option key={t} value={t}>{typeColors[t].label}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={handleSave}
              style={{ padding: '9px 24px', borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              {editId !== null ? '💾 Saqlash' : '+ Qo\'shish'}
            </button>
            <button onClick={() => { setAdding(false); setEditId(null); }}
              style={{ padding: '9px 20px', borderRadius: 8, background: 'transparent', color, border: '1.5px solid rgba(128,128,128,0.2)', cursor: 'pointer' }}>
              Bekor
            </button>
          </div>
        </div>
      )}

      {/* Subjects list */}
      <div style={{ background: card, borderRadius: 12, overflow: 'hidden' }}>
        {subjects.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: muted }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📚</div>
            <div>{activeYear}-kurs uchun hali fan qo'shilmagan</div>
          </div>
        ) : subjects.map((subj, idx) => (
          <div key={subj.id} style={{
            padding: '14px 20px', borderBottom: '1px solid rgba(128,128,128,0.08)',
            display: 'flex', alignItems: 'center', gap: 14
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 6,
              background: sub, color: muted, fontSize: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
              flexShrink: 0
            }}>
              {idx + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, color, fontSize: 14 }}>{subj.name}</div>
              <div style={{ fontSize: 12, color: muted, marginTop: 2 }}>⭐ {subj.credits} kredit</div>
            </div>
            <span style={{
              padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
              background: typeColors[subj.type]?.bg,
              color: typeColors[subj.type]?.color,
            }}>
              {typeColors[subj.type]?.label}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => openEdit(subj)}
                style={{ padding: '5px 12px', borderRadius: 6, background: '#dbeafe', color: '#1e40af', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                ✏️
              </button>
              <button onClick={() => remove(subj.id)}
                style={{ padding: '5px 12px', borderRadius: 6, background: '#fee2e2', color: '#991b1b', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
