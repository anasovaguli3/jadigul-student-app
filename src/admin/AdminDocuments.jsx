import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  collection, onSnapshot, doc,
  updateDoc, orderBy, query,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const statusCfg = {
  pending:  { label: 'Kutilmoqda', bg: '#fef9c3', color: '#854d0e' },
  approved: { label: 'Tasdiqlandi', bg: '#dcfce7', color: '#15803d' },
  rejected: { label: 'Rad etildi', bg: '#fee2e2', color: '#991b1b' },
};

export default function AdminDocuments() {
  const { darkMode } = useApp();
  const [docs,   setDocs]   = useState([]);
  const [loading,setLoading]= useState(true);
  const [filter, setFilter] = useState('all');

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Real-time Firestore
  useEffect(() => {
    const q = query(collection(db, 'documents'), orderBy('requestDate', 'desc'));
    const unsub = onSnapshot(q, snap => {
      setDocs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, 'documents', id), {
      status,
      readyDate: status === 'approved' ? new Date().toISOString().slice(0, 10) : null,
    });
  };

  const filtered = filter === 'all' ? docs : docs.filter(d => d.status === filter);
  const counts   = {
    all:      docs.length,
    pending:  docs.filter(d => d.status === 'pending').length,
    approved: docs.filter(d => d.status === 'approved').length,
    rejected: docs.filter(d => d.status === 'rejected').length,
  };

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
          { key: 'all',      label: 'Jami',       icon: '📄', col: '#2563eb', bg: '#dbeafe' },
          { key: 'pending',  label: 'Kutilmoqda',  icon: '⏳', col: '#d97706', bg: '#fef9c3' },
          { key: 'approved', label: 'Tasdiqlandi', icon: '✅', col: '#16a34a', bg: '#dcfce7' },
          { key: 'rejected', label: 'Rad etildi',  icon: '❌', col: '#dc2626', bg: '#fee2e2' },
        ].map(s => (
          <div key={s.key}
            style={{ background: card, borderRadius: 12, padding: 16, cursor: 'pointer', border: filter === s.key ? `2px solid ${s.col}` : '2px solid transparent' }}
            onClick={() => setFilter(s.key)}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: s.col }}>{counts[s.key]}</div>
            <div style={{ fontSize: 12, color: muted }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* List */}
      <div style={{ background: card, borderRadius: 12, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: muted }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📄</div>
            <div>So'rovlar yo'q</div>
          </div>
        ) : filtered.map(d => (
          <div key={d.id} style={{ padding: '16px 20px', borderBottom: '1px solid rgba(128,128,128,0.08)', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, color, fontSize: 14, marginBottom: 4 }}>{d.type}</div>
              <div style={{ fontSize: 12, color: muted }}>
                👤 {d.userName || 'Noma\'lum'} &nbsp;•&nbsp; 📧 {d.userEmail} &nbsp;•&nbsp; 📅 {d.requestDate}
              </div>
              {d.reason && <div style={{ fontSize: 12, color: muted, marginTop: 2 }}>📝 {d.reason}</div>}
              {d.readyDate && <div style={{ fontSize: 12, color: '#16a34a', marginTop: 2 }}>✅ Tayyor: {d.readyDate}</div>}
            </div>
            <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: statusCfg[d.status]?.bg, color: statusCfg[d.status]?.color, flexShrink: 0 }}>
              {statusCfg[d.status]?.label}
            </span>
            {d.status === 'pending' && (
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => updateStatus(d.id, 'approved')}
                  style={{ padding: '6px 14px', borderRadius: 8, background: '#dcfce7', color: '#15803d', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
                  ✅ Tasdiqlash
                </button>
                <button onClick={() => updateStatus(d.id, 'rejected')}
                  style={{ padding: '6px 14px', borderRadius: 8, background: '#fee2e2', color: '#991b1b', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
                  ❌ Rad etish
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
