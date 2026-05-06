import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  collection, addDoc, query, where,
  onSnapshot, orderBy,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const docTypes = [
  "O'qish ma'lumotnomasi", "Yotoqxona ma'lumotnomasi",
  'Akademik malumotnoma', 'Talaba guvohnomasi',
  "Stipendiya ma'lumotnomasi", "Diplom ko'chirma",
];

const statusConfig = {
  approved: { label: 'Tasdiqlandi', badge: 'badge-success', icon: '✅' },
  pending:  { label: "Ko'rilmoqda", badge: 'badge-warning',  icon: '⏳' },
  rejected: { label: 'Rad etildi',  badge: 'badge-danger',   icon: '❌' },
};

export default function Documents() {
  const { t, darkMode, user } = useApp();
  const [docs,      setDocs]      = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [docType,   setDocType]   = useState('');
  const [reason,    setReason]    = useState('');
  const [copies,    setCopies]    = useState('1');
  const [docLang,   setDocLang]   = useState("O'zbek tilida");
  const [submitted, setSubmitted] = useState(false);
  const [tab,       setTab]       = useState('request');

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  // Real-time Firestore listener — faqat bu foydalanuvchi hujjatlarini
  useEffect(() => {
    if (!user?.email) return;
    const q = query(
      collection(db, 'documents'),
      where('userEmail', '==', user.email),
      orderBy('requestDate', 'desc')
    );
    const unsub = onSnapshot(q, snap => {
      setDocs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, [user?.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!docType) return;
    await addDoc(collection(db, 'documents'), {
      userEmail:   user.email,
      userName:    user.name,
      userId:      user.uid,
      type:        docType,
      reason:      reason,
      copies:      Number(copies),
      language:    docLang,
      status:      'pending',
      requestDate: new Date().toISOString().slice(0, 10),
      readyDate:   null,
    });
    setSubmitted(true);
    setDocType(''); setReason('');
    setTimeout(() => setSubmitted(false), 3000);
    setTab('status');
  };

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.documents}</h1>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'request' ? 'active' : ''}`} style={{ color }} onClick={() => setTab('request')}>
          📋 So'rov yuborish
        </button>
        <button className={`tab-btn ${tab === 'status' ? 'active' : ''}`} style={{ color }} onClick={() => setTab('status')}>
          📊 Holat kuzatish {docs.filter(d=>d.status==='pending').length > 0 && `(${docs.filter(d=>d.status==='pending').length})`}
        </button>
      </div>

      {tab === 'request' && (
        <div className="card" style={{ background: card, color, maxWidth: 560 }}>
          <div className="card-title" style={{ marginBottom: 20 }}>📄 Yangi hujjat so'rovi</div>

          {submitted && <div className="alert alert-success">✅ So'rovingiz qabul qilindi! 1-3 ish kuni ichida tayyor bo'ladi.</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Hujjat turi</label>
              <select className="form-select" style={{ color }} value={docType} onChange={e => setDocType(e.target.value)} required>
                <option value="">Tanlang...</option>
                {docTypes.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">So'rov sababi (ixtiyoriy)</label>
              <input className="form-input" style={{ color }} placeholder="Masalan: bank uchun, chet elga chiqish uchun..." value={reason} onChange={e => setReason(e.target.value)} />
            </div>
            <div className="resp-grid-2" style={{ gap: 12 }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Necha nusxa</label>
                <select className="form-select" style={{ color }} value={copies} onChange={e => setCopies(e.target.value)}>
                  {[1,2,3,5].map(n => <option key={n} value={n}>{n} nusxa</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Til</label>
                <select className="form-select" style={{ color }} value={docLang} onChange={e => setDocLang(e.target.value)}>
                  <option>O'zbek tilida</option>
                  <option>Rus tilida</option>
                  <option>Ingliz tilida</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 16 }}>
              📤 Yuborish
            </button>
          </form>
        </div>
      )}

      {tab === 'status' && (
        <div>
          {loading ? (
            <div className="card" style={{ background: card, color, textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>⏳</div>
              <div style={{ color: muted }}>Yuklanmoqda...</div>
            </div>
          ) : docs.length === 0 ? (
            <div className="card" style={{ background: card, color, textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>📄</div>
              <div style={{ color: muted }}>Hali so'rovlar yo'q</div>
            </div>
          ) : docs.map(doc => (
            <div key={doc.id} className="card" style={{ background: card, color }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{doc.type}</div>
                  <div style={{ fontSize: 13, color: muted }}>
                    📅 {doc.requestDate}
                    {doc.copies > 1 && ` • ${doc.copies} nusxa`}
                    {doc.language && ` • ${doc.language}`}
                  </div>
                  {doc.readyDate && (
                    <div style={{ fontSize: 13, color: '#16a34a', marginTop: 4 }}>✅ Tayyor: {doc.readyDate}</div>
                  )}
                  {doc.reason && (
                    <div style={{ fontSize: 12, color: muted, marginTop: 4 }}>📝 {doc.reason}</div>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{statusConfig[doc.status]?.icon}</span>
                  <span className={`badge ${statusConfig[doc.status]?.badge}`}>
                    {statusConfig[doc.status]?.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
