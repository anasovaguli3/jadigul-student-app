import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  collection, addDoc, onSnapshot,
  orderBy, query, updateDoc, doc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const CATEGORIES = [
  { value: 'all',      label: 'Barchasi',    icon: '📋' },
  { value: 'lost',     label: "Yo'qolgan",   icon: '❓' },
  { value: 'found',    label: 'Topilgan',    icon: '✅' },
  { value: 'resolved', label: 'Yechilgan',   icon: '🎉' },
];

export default function LostFound() {
  const { t, darkMode, user } = useApp();
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState('all');
  const [tab,     setTab]     = useState('list');
  const [contact, setContact] = useState(null); // modal
  const [form,    setForm]    = useState({
    type: 'lost', item: '', location: '', description: '', contact: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const sub   = darkMode ? '#0f172a' : '#f8fafc';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Firestore real-time
  useEffect(() => {
    const q = query(collection(db, 'lostfound'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, snap => {
      setItems(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  const filtered = items.filter(i => {
    if (filter === 'all')      return i.status !== 'resolved';
    if (filter === 'resolved') return i.status === 'resolved';
    return i.type === filter && i.status !== 'resolved';
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.item.trim() || !form.location.trim() || !form.contact.trim()) return;
    setSubmitting(true);
    await addDoc(collection(db, 'lostfound'), {
      ...form,
      status:    'active',
      date:      new Date().toISOString().slice(0, 10),
      userEmail: user.email,
      userName:  user.name,
    });
    setForm({ type: 'lost', item: '', location: '', description: '', contact: '' });
    setTab('list');
    setSubmitting(false);
  };

  // "Topildi" — e'lonni yechilgan deb belgilash
  const markResolved = async (id) => {
    await updateDoc(doc(db, 'lostfound', id), {
      status:     'resolved',
      resolvedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const counts = {
    lost:     items.filter(i => i.type === 'lost'     && i.status !== 'resolved').length,
    found:    items.filter(i => i.type === 'found'    && i.status !== 'resolved').length,
    resolved: items.filter(i => i.status === 'resolved').length,
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.lostFound}</h1>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab-btn ${tab === 'list' ? 'active' : ''}`} style={{ color }} onClick={() => setTab('list')}>
          📋 Ro'yxat
        </button>
        <button className={`tab-btn ${tab === 'add' ? 'active' : ''}`} style={{ color }} onClick={() => setTab('add')}>
          ➕ E'lon qo'shish
        </button>
      </div>

      {/* ── RO'YXAT ── */}
      {tab === 'list' && (
        <>
          {/* Filter */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {CATEGORIES.map(f => (
              <button key={f.value}
                className={`btn btn-sm ${filter === f.value ? 'btn-primary' : ''}`}
                style={filter !== f.value ? { background: card, color, border: '1.5px solid rgba(128,128,128,0.2)' } : {}}
                onClick={() => setFilter(f.value)}>
                {f.icon} {f.label}
                {f.value !== 'all' && counts[f.value] > 0 && (
                  <span style={{ marginLeft: 4, background: filter === f.value ? 'rgba(255,255,255,0.3)' : '#e2e8f0', borderRadius: 10, padding: '0 6px', fontSize: 11 }}>
                    {counts[f.value]}
                  </span>
                )}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="card" style={{ background: card, color, textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>⏳</div>
              <div style={{ color: muted }}>Yuklanmoqda...</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ background: card, color, textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>
                {filter === 'resolved' ? '🎉' : '🔍'}
              </div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>
                {filter === 'resolved' ? 'Yechilgan e\'lonlar yo\'q' : 'E\'lonlar yo\'q'}
              </div>
              <div style={{ fontSize: 13, color: muted, marginTop: 6 }}>
                {filter !== 'resolved' && 'Birinchi bo\'lib e\'lon qo\'shing!'}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filtered.map(item => {
                const isOwner    = item.userEmail === user.email;
                const isResolved = item.status === 'resolved';

                return (
                  <div key={item.id} className="card" style={{
                    background: card, color, margin: 0,
                    borderLeft: `4px solid ${
                      isResolved ? '#94a3b8' :
                      item.type === 'lost' ? '#dc2626' : '#16a34a'
                    }`,
                    opacity: isResolved ? 0.75 : 1,
                  }}>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span className={`badge ${item.type === 'lost' ? 'badge-danger' : 'badge-success'}`}>
                          {item.type === 'lost' ? "❓ Yo'qolgan" : '✅ Topilgan'}
                        </span>
                        {isResolved && (
                          <span className="badge" style={{ background: '#f1f5f9', color: '#64748b' }}>
                            🎉 Yechildi
                          </span>
                        )}
                        {isOwner && (
                          <span style={{ fontSize: 11, color: '#2563eb', fontWeight: 600 }}>👤 Sizning e'loningiz</span>
                        )}
                      </div>
                      <span style={{ fontSize: 12, color: muted }}>📅 {item.date}</span>
                    </div>

                    {/* Narsa */}
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{item.item}</div>

                    {/* Joy */}
                    <div style={{ fontSize: 13, color: muted, marginBottom: item.description ? 6 : 12 }}>
                      📍 {item.location}
                    </div>

                    {/* Tavsif */}
                    {item.description && (
                      <div style={{ fontSize: 13, color, marginBottom: 12, padding: '8px 12px', background: sub, borderRadius: 8 }}>
                        {item.description}
                      </div>
                    )}

                    {/* Kim qo'shgan */}
                    <div style={{ fontSize: 12, color: muted, marginBottom: 12 }}>
                      👤 {item.userName || 'Noma\'lum talaba'}
                    </div>

                    {/* Tugmalar */}
                    {!isResolved && (
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {/* Aloqa tugmasi */}
                        <button
                          onClick={() => setContact(item)}
                          style={{
                            padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
                            background: '#2563eb', color: 'white', fontSize: 13, fontWeight: 600,
                            display: 'flex', alignItems: 'center', gap: 6,
                          }}>
                          📞 Aloqaga chiqish
                        </button>

                        {/* Topildi tugmasi — faqat o'z e'loni yoki istalgan kishi */}
                        <button
                          onClick={() => {
                            if (window.confirm('Bu narsani topildi/yechildi deb belgilaysizmi?')) {
                              markResolved(item.id);
                            }
                          }}
                          style={{
                            padding: '8px 16px', borderRadius: 8, border: '1.5px solid #16a34a',
                            cursor: 'pointer', background: 'transparent',
                            color: '#16a34a', fontSize: 13, fontWeight: 600,
                            display: 'flex', alignItems: 'center', gap: 6,
                          }}>
                          🎉 Topildi / Yechildi
                        </button>
                      </div>
                    )}

                    {isResolved && (
                      <div style={{ fontSize: 13, color: '#16a34a', fontWeight: 600 }}>
                        🎉 Bu masala yechildi{item.resolvedAt ? ` — ${item.resolvedAt}` : ''}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ── E'LON QO'SHISH ── */}
      {tab === 'add' && (
        <div className="card" style={{ background: card, color, maxWidth: 520 }}>
          <div className="card-title" style={{ marginBottom: 16 }}>
            {form.type === 'lost' ? "❓ Yo'qolgan narsa e'loni" : "✅ Topilgan narsa e'loni"}
          </div>
          <form onSubmit={handleAdd}>
            {/* Tur */}
            <div className="form-group">
              <label className="form-label">Tur</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { value: 'lost',  label: "❓ Yo'qotdim" },
                  { value: 'found', label: '✅ Topdim' },
                ].map(opt => (
                  <button key={opt.value} type="button"
                    onClick={() => setForm(p => ({ ...p, type: opt.value }))}
                    style={{
                      flex: 1, padding: '10px', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', border: '2px solid',
                      borderColor: form.type === opt.value ? '#2563eb' : 'rgba(128,128,128,0.2)',
                      background: form.type === opt.value ? '#dbeafe' : 'transparent',
                      color: form.type === opt.value ? '#1e40af' : muted,
                    }}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Narsa */}
            <div className="form-group">
              <label className="form-label">Narsa nomi</label>
              <input className="form-input" style={{ color }} required
                placeholder="Masalan: Qora sumka, Samsung telefon, Guvohnoma..."
                value={form.item} onChange={e => setForm(p => ({ ...p, item: e.target.value }))} />
            </div>

            {/* Joy */}
            <div className="form-group">
              <label className="form-label">
                {form.type === 'lost' ? "Qayerda yo'qotdingiz?" : 'Qayerda topdingiz?'}
              </label>
              <input className="form-input" style={{ color }} required
                placeholder="Masalan: 3-bino, 201-auditoriya, kutubxona..."
                value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
            </div>

            {/* Tavsif */}
            <div className="form-group">
              <label className="form-label">Qo'shimcha tavsif (ixtiyoriy)</label>
              <textarea className="form-input" style={{ color, resize: 'vertical' }} rows={2}
                placeholder="Rang, belgi, boshqa ma'lumotlar..."
                value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
            </div>

            {/* Aloqa */}
            <div className="form-group">
              <label className="form-label">Aloqa (telefon yoki Telegram)</label>
              <input className="form-input" style={{ color }} required
                placeholder="+998 90 123 45 67 yoki @username"
                value={form.contact} onChange={e => setForm(p => ({ ...p, contact: e.target.value }))} />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}
              style={{ height: 44, fontSize: 15 }}>
              {submitting ? '⏳...' : '📤 E\'lon qo\'shish'}
            </button>
          </form>
        </div>
      )}

      {/* ── ALOQA MODALI ── */}
      {contact && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300, padding: 20 }}
          onClick={() => setContact(null)}>
          <div className="card"
            style={{ background: card, color, width: 380, maxWidth: '90vw', margin: 0 }}
            onClick={e => e.stopPropagation()}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>📞 Aloqa ma'lumotlari</div>
              <button onClick={() => setContact(null)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: muted }}>✕</button>
            </div>

            {/* Narsa haqida */}
            <div style={{ background: sub, borderRadius: 10, padding: '12px 14px', marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: muted, marginBottom: 4 }}>NARSA</div>
              <div style={{ fontWeight: 700, color }}>{contact.item}</div>
              <div style={{ fontSize: 13, color: muted, marginTop: 4 }}>📍 {contact.location}</div>
            </div>

            {/* E'lon egasi */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: muted, marginBottom: 6, fontWeight: 600 }}>E'LON EGASI</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16 }}>
                  {contact.userName?.[0] || '?'}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color }}>{contact.userName}</div>
                  <div style={{ fontSize: 12, color: muted }}>{contact.userEmail}</div>
                </div>
              </div>
            </div>

            {/* Aloqa raqami */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: muted, marginBottom: 6, fontWeight: 600 }}>ALOQA</div>
              <div style={{
                background: '#dbeafe', borderRadius: 10, padding: '12px 16px',
                fontSize: 16, fontWeight: 700, color: '#1e40af', textAlign: 'center',
                letterSpacing: 0.5,
              }}>
                {contact.contact}
              </div>
            </div>

            {/* Tugmalar */}
            <div style={{ display: 'flex', gap: 8 }}>
              {contact.contact.startsWith('+') || contact.contact.match(/^\d/) ? (
                <a href={`tel:${contact.contact.replace(/\s/g,'')}`}
                  style={{ flex: 1, padding: '10px', borderRadius: 8, background: '#16a34a', color: 'white', textAlign: 'center', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                  📲 Qo'ng'iroq
                </a>
              ) : contact.contact.startsWith('@') ? (
                <a href={`https://t.me/${contact.contact.slice(1)}`} target="_blank" rel="noreferrer"
                  style={{ flex: 1, padding: '10px', borderRadius: 8, background: '#0088cc', color: 'white', textAlign: 'center', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                  ✈️ Telegram
                </a>
              ) : (
                <a href={`mailto:${contact.contact}`}
                  style={{ flex: 1, padding: '10px', borderRadius: 8, background: '#2563eb', color: 'white', textAlign: 'center', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                  📧 Email
                </a>
              )}
              <button onClick={() => setContact(null)}
                style={{ padding: '10px 16px', borderRadius: 8, border: '1.5px solid rgba(128,128,128,0.2)', background: 'transparent', color, cursor: 'pointer', fontSize: 14 }}>
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
