import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user, t, darkMode, updateProfile } = useApp();

  // Real ma'lumotlar user dan
  const [editing, setEditing]   = useState(false);
  const [phone,  setPhone]      = useState(user?.phone || '');
  const [bio,    setBio]        = useState(user?.bio   || '');

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Grades - user ning o'z ma'lumotlari (admin kiritgan)
  const grades   = user?.grades || [];
  const gpa      = grades.filter(g => g.grade > 0).length
    ? (grades.filter(g => g.grade > 0).reduce((s, g) => s + g.grade / 25, 0) / grades.filter(g=>g.grade>0).length).toFixed(2)
    : (user?.gpa > 0 ? user.gpa : '—');
  const totalCredits = grades.reduce((s, g) => s + Number(g.credits || 0), 0);
  const avgAttendance = grades.length
    ? Math.round(grades.reduce((s, g) => s + Number(g.attendance || 0), 0) / grades.length)
    : 0;
  const debts = grades.filter(g => g.hasDebt);

  const handleSave = async () => {
    await updateProfile({ phone, bio });
    setEditing(false);
  };

  const achievements = [
    { icon: '🏆', title: 'Reyting Top-10', desc: '2024/2025 o\'quv yili' },
    { icon: '📚', title: 'A\'lo talaba', desc: '1-semestr, 2024' },
    { icon: '⚽', title: 'Sport faoli', desc: 'Jamoaviy sport' },
    { icon: '🎓', title: "Ro'yxatdan o'tdi", desc: 'Campus App talabasi' },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.profile}</h1>

      {/* Profile Header */}
      <div className="card" style={{ background: card, color, marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{
            width: 90, height: 90, borderRadius: 20,
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36, color: 'white', fontWeight: 700, flexShrink: 0
          }}>
            {user?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{user?.name}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              {user?.faculty  && <span className="badge badge-info">{user.faculty}</span>}
              {user?.year     && <span className="badge badge-gray">{user.year}-kurs</span>}
              {user?.group    && <span className="badge badge-gray">👥 {user.group}</span>}
              {user?.studentId && <span className="badge badge-gray">{user.studentId}</span>}
            </div>
            <div style={{ fontSize: 13, color: muted, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div>📧 {user?.email}</div>
              {!editing && phone && <div>📞 {phone}</div>}
            </div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => { if (editing) handleSave(); else setEditing(true); }}>
            {editing ? '✅ Saqlash' : '✏️ Tahrirlash'}
          </button>
        </div>

        {editing && (
          <div style={{ marginTop: 16, borderTop: '1px solid rgba(128,128,128,0.1)', paddingTop: 16 }}>
            <div className="form-group">
              <label className="form-label">Telefon</label>
              <input className="form-input" style={{ color }} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+998 90 123 45 67" />
            </div>
            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea className="form-input" style={{ color, resize: 'vertical' }} rows={3} value={bio} onChange={e => setBio(e.target.value)} placeholder="O'zingiz haqingizda yozing..." />
            </div>
            <button className="btn btn-primary" onClick={handleSave}>Saqlash</button>
          </div>
        )}

        {!editing && bio && (
          <p style={{ marginTop: 16, fontSize: 13, color: muted, borderTop: '1px solid rgba(128,128,128,0.1)', paddingTop: 14 }}>{bio}</p>
        )}
      </div>

      <div className="resp-grid-2">
        {/* Akademik ko'rsatkichlar */}
        <div className="card" style={{ background: card, color }}>
          <div className="card-title" style={{ marginBottom: 16 }}>📊 Akademik ko'rsatkichlar</div>
          {[
            { label: 'GPA',             value: gpa,                             icon: '🎯', col: '#2563eb' },
            { label: 'Kreditlar',       value: totalCredits || '—',             icon: '📚', col: '#16a34a' },
            { label: 'Kurs',            value: `${user?.year || '—'}-kurs`,     icon: '📅', col: '#7c3aed' },
            { label: "O'rtacha davomad",value: grades.length ? `${avgAttendance}%` : '—', icon: '✅', col: '#d97706' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 3 ? '1px solid rgba(128,128,128,0.08)' : 'none' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span>{s.icon}</span>
                <span style={{ fontSize: 13, color: muted }}>{s.label}</span>
              </div>
              <span style={{ fontWeight: 700, color: s.col }}>{s.value}</span>
            </div>
          ))}

          {/* Guruh / Telefon */}
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(128,128,128,0.08)' }}>
            {[
              { icon: '👥', label: 'Guruh', val: user?.group },
              { icon: '📞', label: 'Telefon', val: phone || user?.phone },
              { icon: '🆔', label: 'Talaba ID', val: user?.studentId },
            ].filter(r => r.val).map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '6px 0', fontSize: 13 }}>
                <span>{r.icon}</span>
                <span style={{ color: muted }}>{r.label}:</span>
                <span style={{ fontWeight: 600, color }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio va yutuqlar */}
        <div className="card" style={{ background: card, color }}>
          <div className="card-title" style={{ marginBottom: 16 }}>🏅 Portfolio va yutuqlar</div>
          {achievements.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 0', borderBottom: i < achievements.length - 1 ? '1px solid rgba(128,128,128,0.08)' : 'none' }}>
              <span style={{ fontSize: 22 }}>{a.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{a.title}</div>
                <div style={{ fontSize: 11, color: muted }}>{a.desc}</div>
              </div>
            </div>
          ))}

          {/* Qarzdorlik holati */}
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(128,128,128,0.08)' }}>
            {debts.length > 0 ? (
              <div style={{ background: '#fee2e2', borderRadius: 8, padding: '10px 14px' }}>
                <div style={{ color: '#991b1b', fontWeight: 600, fontSize: 13 }}>⚠️ Qarzdorlik mavjud</div>
                <div style={{ color: '#991b1b', fontSize: 12, marginTop: 4 }}>{debts.map(d => d.subject).join(', ')}</div>
              </div>
            ) : (
              <div style={{ background: '#dcfce7', borderRadius: 8, padding: '10px 14px' }}>
                <div style={{ color: '#15803d', fontWeight: 600, fontSize: 13 }}>✅ Qarzdorlik yo'q</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
