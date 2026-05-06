import { useState } from 'react';
import { useApp } from '../context/AppContext';

const SCHED_KEY = 'campus_schedule';

const DAYS = ['Dushanba','Seshanba','Chorshanba','Payshanba','Juma'];
const TIMES = ['08:00','09:30','11:00','12:30','14:00','15:30','17:00'];

const defaultSchedule = [
  { id: 1, day: 'Dushanba', time: '08:00', subject: 'Matematik Tahlil', teacher: 'Karimov A.', room: '201', type: 'lecture' },
  { id: 2, day: 'Dushanba', time: '09:30', subject: 'Algoritmlar', teacher: 'Rahimov B.', room: '105', type: 'practice' },
  { id: 3, day: 'Seshanba', time: '11:00', subject: 'Fizika', teacher: 'Toshmatov C.', room: '301', type: 'lecture' },
  { id: 4, day: 'Chorshanba', time: '08:00', subject: "Ma'lumotlar bazasi", teacher: 'Nazarov D.', room: '202', type: 'lab' },
  { id: 5, day: 'Payshanba', time: '14:00', subject: 'Ingliz tili', teacher: 'Smirnova E.', room: '110', type: 'practice' },
  { id: 6, day: 'Juma', time: '09:30', subject: 'Kompyuter tarmoqlari', teacher: 'Yusupov F.', room: '401', type: 'lecture' },
];

const getSchedule = () => JSON.parse(localStorage.getItem(SCHED_KEY) || JSON.stringify(defaultSchedule));
const saveSchedule = (s) => localStorage.setItem(SCHED_KEY, JSON.stringify(s));

const typeCfg = {
  lecture:  { label: 'Ma\'ruza', bg: '#dbeafe', color: '#1e40af' },
  practice: { label: 'Amaliyot', bg: '#dcfce7', color: '#15803d' },
  lab:      { label: 'Laboratoriya', bg: '#fef9c3', color: '#854d0e' },
};

const empty = { day: 'Dushanba', time: '08:00', subject: '', teacher: '', room: '', type: 'lecture' };

export default function AdminSchedule() {
  const { darkMode } = useApp();
  const [schedule, setSchedule] = useState(getSchedule());
  const [adding, setAdding]     = useState(false);
  const [editing, setEditing]   = useState(null); // { idx, item }
  const [form, setForm]         = useState(empty);
  const [activeDay, setActiveDay] = useState('Dushanba');

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  const dayItems = schedule
    .filter(s => s.day === activeDay)
    .sort((a, b) => a.time.localeCompare(b.time));

  const openAdd = () => {
    setForm({ ...empty, day: activeDay });
    setEditing(null);
    setAdding(true);
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setEditing(item.id);
    setAdding(true);
  };

  const save = () => {
    if (!form.subject.trim() || !form.teacher.trim() || !form.room.trim()) return;
    let updated;
    if (editing !== null) {
      updated = schedule.map(s => s.id === editing ? { ...form, id: editing } : s);
    } else {
      updated = [...schedule, { ...form, id: Date.now() }];
    }
    setSchedule(updated);
    saveSchedule(updated);
    setAdding(false);
    setEditing(null);
  };

  const remove = (id) => {
    const updated = schedule.filter(s => s.id !== id);
    setSchedule(updated);
    saveSchedule(updated);
  };

  const inputStyle = {
    width: '100%', padding: '9px 12px', borderRadius: 8,
    border: '1.5px solid rgba(128,128,128,0.2)',
    background: 'transparent', color, fontSize: 14, outline: 'none',
  };

  return (
    <div>
      {/* Day tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {DAYS.map(d => (
          <button key={d} onClick={() => setActiveDay(d)}
            style={{
              padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontWeight: 600, fontSize: 13,
              background: activeDay === d ? '#2563eb' : card,
              color: activeDay === d ? 'white' : muted,
            }}>
            {d}
            <span style={{ marginLeft: 6, fontSize: 11, opacity: 0.8 }}>
              ({schedule.filter(s => s.day === d).length})
            </span>
          </button>
        ))}
        <button onClick={openAdd}
          style={{ marginLeft: 'auto', padding: '8px 20px', borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
          + Dars qo'shish
        </button>
      </div>

      {/* Add/Edit form */}
      {adding && (
        <div style={{ background: card, borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color, marginBottom: 16 }}>
            {editing !== null ? 'Darsni tahrirlash' : 'Yangi dars'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>KUN</label>
              <select value={form.day} onChange={e => setForm(p => ({ ...p, day: e.target.value }))} style={inputStyle}>
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>VAQT</label>
              <select value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} style={inputStyle}>
                {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>TURI</label>
              <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} style={inputStyle}>
                {Object.entries(typeCfg).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>FAN NOMI</label>
              <input value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} style={inputStyle} placeholder="Matematik Tahlil" />
            </div>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>O'QITUVCHI</label>
              <input value={form.teacher} onChange={e => setForm(p => ({ ...p, teacher: e.target.value }))} style={inputStyle} placeholder="Karimov A." />
            </div>
            <div>
              <label style={{ fontSize: 12, color: muted, display: 'block', marginBottom: 4 }}>XONA</label>
              <input value={form.room} onChange={e => setForm(p => ({ ...p, room: e.target.value }))} style={inputStyle} placeholder="201" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={save}
              style={{ padding: '9px 24px', borderRadius: 8, background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              {editing !== null ? '💾 Saqlash' : '+ Qo\'shish'}
            </button>
            <button onClick={() => { setAdding(false); setEditing(null); }}
              style={{ padding: '9px 20px', borderRadius: 8, background: 'transparent', color, border: '1.5px solid rgba(128,128,128,0.2)', cursor: 'pointer' }}>
              Bekor
            </button>
          </div>
        </div>
      )}

      {/* Schedule list */}
      <div style={{ background: card, borderRadius: 12, overflow: 'hidden' }}>
        {dayItems.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: muted }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📅</div>
            <div>{activeDay} kuni dars yo'q</div>
          </div>
        ) : dayItems.map(item => (
          <div key={item.id} style={{ padding: '14px 20px', borderBottom: '1px solid rgba(128,128,128,0.08)', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 52, textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color }}>{item.time}</div>
            </div>
            <div style={{ width: 3, height: 40, borderRadius: 4, background: typeCfg[item.type]?.color || '#64748b', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, color, fontSize: 14, marginBottom: 3 }}>{item.subject}</div>
              <div style={{ fontSize: 12, color: muted }}>👨‍🏫 {item.teacher} &nbsp;•&nbsp; 🚪 {item.room}-xona</div>
            </div>
            <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: typeCfg[item.type]?.bg, color: typeCfg[item.type]?.color }}>
              {typeCfg[item.type]?.label}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => openEdit(item)}
                style={{ padding: '5px 12px', borderRadius: 6, background: '#dbeafe', color: '#1e40af', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                ✏️
              </button>
              <button onClick={() => remove(item.id)}
                style={{ padding: '5px 12px', borderRadius: 6, background: '#fee2e2', color: '#991b1b', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="resp-grid-3" style={{ marginTop: 16, gap: 10 }}>
        {Object.entries(typeCfg).map(([k, v]) => (
          <div key={k} style={{ background: card, borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: v.color }} />
            <span style={{ fontSize: 13, color: muted }}>{v.label}</span>
            <span style={{ marginLeft: 'auto', fontWeight: 700, color, fontSize: 15 }}>
              {schedule.filter(s => s.type === k).length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
