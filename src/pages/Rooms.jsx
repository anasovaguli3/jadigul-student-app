import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { roomsData } from '../data/mockData';
import {
  collection, addDoc, deleteDoc, doc, onSnapshot,
  query, where,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const formatTime = (ms) => new Date(ms).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
const formatDate = (ms) => new Date(ms).toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit' });

const remaining = (endMs) => {
  const diff = endMs - Date.now();
  if (diff <= 0) return "Muddati o'tdi";
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  return h > 0 ? `${h}s ${m}d qoldi` : `${m} daqiqa qoldi`;
};

const mergeRooms = (rooms, bookings) =>
  rooms.map(room => {
    const booking = bookings.find(b => b.roomId === room.id);
    return { ...room, available: !booking, booking: booking || null };
  });

export default function Rooms() {
  const { t, darkMode, user } = useApp();

  const [bookings, setBookings] = useState([]);
  const [rooms,    setRooms]    = useState(roomsData);
  const [selected, setSelected] = useState(null);
  const [time,     setTime]     = useState('');
  const [duration, setDuration] = useState('1');
  const [alert,    setAlert]    = useState(null);
  const [loading,  setLoading]  = useState(false);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  /* ── Real-time Firestore listener — faqat hozir aktiv bronlar ── */
  useEffect(() => {
    const now = Date.now();
    const q = query(collection(db, 'roomBookings'), where('endTime', '>', now));
    const unsub = onSnapshot(q, (snap) => {
      const active = snap.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
      setBookings(active);
      setRooms(mergeRooms(roomsData, active));
    });
    return () => unsub();
  }, []);

  const flash = (msg, type = 'success') => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 4000);
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selected || !time) return;

    const startMs = new Date(time).getTime();
    const endMs   = startMs + Number(duration) * 3600000;
    const nowMs   = Date.now();

    if (startMs < nowMs - 60000) {
      flash("O'tgan vaqtni bron qilib bo'lmaydi!", 'error'); return;
    }

    /* ── Ikki kishi bir xonani bron qilmasin (vaqt ustma-ust) ── */
    const conflict = bookings.find(b =>
      b.roomId === selected.id &&
      b.startTime < endMs &&
      b.endTime > startMs
    );
    if (conflict) {
      flash(
        `⛔ "${selected.name}" ${formatTime(conflict.startTime)}–${formatTime(conflict.endTime)} gacha ${conflict.userName} tomonidan band qilingan!`,
        'error'
      );
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'roomBookings'), {
        roomId:    selected.id,
        roomName:  selected.name,
        userEmail: user?.email || 'guest',
        userName:  user?.name  || 'Talaba',
        startTime: startMs,
        endTime:   endMs,
        duration:  Number(duration),
        createdAt: Date.now(),
      });
      flash(`✅ "${selected.name}" — ${formatDate(startMs)} soat ${formatTime(startMs)}–${formatTime(endMs)} gacha bron qilindi!`);
      setSelected(null);
      setTime('');
      setDuration('1');
    } catch (err) {
      flash('Xatolik yuz berdi: ' + err.message, 'error');
    }
    setLoading(false);
  };

  const handleCancel = async (firestoreId) => {
    try {
      await deleteDoc(doc(db, 'roomBookings', firestoreId));
      flash('Bron bekor qilindi.');
    } catch (err) {
      flash('Xatolik: ' + err.message, 'error');
    }
  };

  const myBookings = bookings.filter(b => b.userEmail === user?.email);

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.rooms}</h1>
      <p style={{ color: muted, fontSize: 14, marginBottom: 20 }}>
        O'z-o'zini tayyorlash uchun auditoriya bron qiling. Bron real vaqtda boshqa talabalarга ham ko'rinadi.
      </p>

      {alert && (
        <div className={`alert ${alert.type === 'error' ? 'alert-danger' : 'alert-success'}`} style={{ marginBottom: 16 }}>
          {alert.msg}
        </div>
      )}

      {/* Mening bronlarim */}
      {myBookings.length > 0 && (
        <div className="card" style={{ background: card, color, marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>📋 Mening bronlarim</div>
          {myBookings.map(b => (
            <div key={b.firestoreId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(128,128,128,0.08)', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{b.roomName}</div>
                <div style={{ fontSize: 12, color: muted }}>
                  {formatDate(b.startTime)} • {formatTime(b.startTime)}–{formatTime(b.endTime)} ({b.duration} soat)
                </div>
                <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 600, marginTop: 2 }}>⏱ {remaining(b.endTime)}</div>
              </div>
              <button onClick={() => handleCancel(b.firestoreId)}
                style={{ padding: '6px 14px', borderRadius: 8, background: '#fee2e2', color: '#991b1b', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                ✕ Bekor
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Xonalar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {rooms.map(room => (
          <div key={room.id} className="card" style={{
            background: card, color, margin: 0,
            borderLeft: `4px solid ${room.available ? '#16a34a' : '#dc2626'}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{room.name}</span>
              <span className={`badge ${room.available ? 'badge-success' : 'badge-danger'}`}>
                {room.available ? '✅ Bo\'sh' : '🔒 Band'}
              </span>
            </div>

            <div style={{ fontSize: 13, color: muted, marginBottom: 10 }}>
              <div>👥 Sig'im: {room.capacity} kishi</div>
              <div>🏢 {room.floor}-qavat</div>
              <div style={{ marginTop: 4 }}>🛠️ {room.amenities.join(', ')}</div>
            </div>

            {!room.available && room.booking && (
              <div style={{ background: '#fee2e2', borderRadius: 8, padding: '8px 12px', marginBottom: 10, fontSize: 12 }}>
                <div style={{ color: '#991b1b', fontWeight: 600 }}>
                  🔒 {formatTime(room.booking.startTime)}–{formatTime(room.booking.endTime)} gacha band
                </div>
                <div style={{ color: '#991b1b', marginTop: 2 }}>👤 {room.booking.userName}</div>
                <div style={{ color: '#b45309', marginTop: 1 }}>⏱ {remaining(room.booking.endTime)}</div>
              </div>
            )}

            <button
              className={`btn btn-sm btn-full ${room.available ? 'btn-golden' : ''}`}
              style={!room.available ? { background: '#f1f5f9', color: '#94a3b8', cursor: 'not-allowed' } : {}}
              disabled={!room.available}
              onClick={() => room.available && setSelected(room)}
            >
              {room.available ? '📅 Bron qilish' : 'Band'}
            </button>
          </div>
        ))}
      </div>

      {/* Bron modal */}
      {selected && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300,
        }} onClick={() => setSelected(null)}>
          <div className="card" style={{ background: card, color, width: 420, maxWidth: '90vw', margin: 0 }}
            onClick={e => e.stopPropagation()}>
            <h3 style={{ marginBottom: 6 }}>📅 {selected.name}</h3>
            <p style={{ fontSize: 13, color: muted, marginBottom: 16 }}>
              Sig'im: {selected.capacity} kishi • {selected.floor}-qavat
            </p>
            <form onSubmit={handleBook}>
              <div className="form-group">
                <label className="form-label">Sana va vaqt</label>
                <input type="datetime-local" className="form-input" style={{ color }} required
                  value={time} onChange={e => setTime(e.target.value)}
                  min={new Date().toISOString().slice(0, 16)} />
              </div>
              <div className="form-group">
                <label className="form-label">Qancha soat?</label>
                <select className="form-select" style={{ color }} value={duration} onChange={e => setDuration(e.target.value)}>
                  {[1,2,3,4,5,6].map(h => <option key={h} value={h}>{h} soat</option>)}
                </select>
              </div>
              <div style={{ background: '#fef3dc', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#92400e' }}>
                ℹ️ <strong>{duration} soat</strong> band qilinadi. Bir xonani bir vaqtda faqat 1 kishi bron qila oladi.
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" className="btn btn-golden" style={{ flex: 1 }} disabled={loading}>
                  {loading ? '⏳...' : '✅ Bron qilish'}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>Bekor</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
