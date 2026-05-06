import { useState } from 'react';
import { useApp } from '../context/AppContext';

const steps = [
  { num: '1', title: 'Asosiy kirish', desc: "Old tomondan kirish eshigi, ichkariga kirgach resepshn sizni kutib oladi.", icon: '🚪' },
  { num: '2', title: 'Resepshn', desc: "Resepshnga o'zingizni ro'yxatdan o'tkazirasiz va kerakli ma'lumotni olasiz.", icon: '🛎️' },
  { num: '3', title: "Yo'lak", desc: "Resepshdan so'ng yo'lak orqali kerakli qavatga harakatlanasiz.", icon: '➡️' },
  { num: '4', title: 'Lift yoki Zina', desc: "Lift mavjud. Shuningdek, zina orqali ham yuqoriga chiqishingiz mumkin.", icon: '🛗' },
];

const floors = [
  { qavat: '4-QAVAT', desc: 'Auditoriyalar', color: '#c4973a' },
  { qavat: '3-QAVAT', desc: 'Auditoriyalar', color: '#d4a84b' },
  { qavat: '2-QAVAT', desc: 'Auditoriyalar', color: '#e0b860' },
  { qavat: '1-QAVAT', desc: 'Resepshn • Ma\'lumot markazi', color: '#b8851e' },
];

const info = [
  { icon: '🏢', label: 'Qavatlar soni', val: '4 qavat' },
  { icon: '🚪', label: 'Asosiy kirish', val: "Old tomondan (ko'chadan)" },
  { icon: '🚶', label: "Qo'shimcha chiqish", val: "Yon / orqa tomon" },
  { icon: '🛗', label: 'Lift', val: 'Bor' },
  { icon: '🪜', label: 'Zina', val: 'Bor (har qavatda)' },
];

const useful = [
  "Barcha qavatlarda auditoriyalar bor.",
  "Lift va zina har doim ishlaydi.",
  "Kerakli ma'lumot uchun resepshnga murojaat qiling.",
  "Imtihon yoki darsdan so'ng chiqishni resepshn orqali tasdiqlang.",
];

export default function Map() {
  const { t, darkMode } = useApp();
  const [activeStep, setActiveStep] = useState(null);

  const card  = darkMode ? '#1e293b' : '#ffffff';
  const color = darkMode ? '#e2e8f0' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';
  const sub   = darkMode ? '#0f172a' : '#f8f3eb';

  return (
    <div className="page-container">
      <h1 className="page-title" style={{ color }}>{t.map}</h1>

      {/* ── TOP-DOWN CAMPUS MAP ── */}
      <div style={{ background: card, borderRadius: 16, overflow: 'hidden', marginBottom: 20, border: '1.5px solid rgba(196,151,58,0.15)' }}>
        <div style={{ background: 'linear-gradient(135deg,#c4973a,#b8851e)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>🗺️ Kampus xaritasi — Yuqoridan ko'rinish</span>
        </div>
        <svg viewBox="0 0 700 360" style={{ width: '100%', display: 'block' }}>
          {/* Grass background */}
          <rect width="700" height="360" fill={darkMode ? '#1a2a1a' : '#c8e6c9'} />

          {/* Main road (bottom) */}
          <rect x="0" y="300" width="700" height="60" fill={darkMode ? '#374151' : '#9ca3af'} />
          {/* Road center dashes */}
          <line x1="0" y1="330" x2="700" y2="330" stroke={darkMode ? '#6b7280' : '#d1d5db'} strokeWidth="2" strokeDasharray="30,15" />
          {/* Footpath from road to building */}
          <rect x="315" y="220" width="70" height="80" fill={darkMode ? '#4b5563' : '#e5e7eb'} />
          {/* Sidewalk border */}
          <rect x="315" y="220" width="70" height="80" fill="none" stroke={darkMode ? '#6b7280' : '#9ca3af'} strokeWidth="1.5" />

          {/* PARKING (left) */}
          <rect x="30" y="60" width="180" height="200" rx="6" fill={darkMode ? '#374151' : '#d1d5db'} />
          <rect x="30" y="60" width="180" height="200" rx="6" fill="none" stroke={darkMode ? '#4b5563' : '#9ca3af'} strokeWidth="2" />
          {/* Parking lines */}
          {[0,1,2,3,4,5].map(i => (
            <line key={i} x1={50 + i*28} y1="75" x2={50 + i*28} y2="250" stroke={darkMode ? '#6b7280' : '#9ca3af'} strokeWidth="1" strokeDasharray="8,6" />
          ))}
          {[0,1,2,3].map(i => (
            <line key={i} x1="40" y1={95 + i*40} x2="200" y2={95 + i*40} stroke={darkMode ? '#6b7280' : '#b0b8c1'} strokeWidth="1" />
          ))}
          {/* P letter */}
          <rect x="100" y="140" width="30" height="30" rx="4" fill={darkMode ? '#4b5563' : '#9ca3af'} />
          <text x="115" y="161" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">P</text>
          {/* PARKOVKA label */}
          <text x="120" y="285" textAnchor="middle" fill={darkMode ? '#94a3b8' : '#374151'} fontSize="13" fontWeight="700">PARKOVKA</text>
          {/* Car icons */}
          {[[55,105],[83,105],[111,105],[55,145],[83,145],[111,145]].map(([cx,cy],i) => (
            <rect key={i} x={cx} y={cy} width="22" height="32" rx="4" fill={darkMode ? '#6b7280' : '#94a3b8'} opacity="0.7" />
          ))}

          {/* MAIN BUILDING (center) */}
          <rect x="230" y="30" width="240" height="190" rx="8" fill={darkMode ? '#1e3a5f' : '#bfdbfe'} stroke="#c4973a" strokeWidth="2.5" />
          {/* Building windows rows */}
          {[0,1,2,3].map(floor => (
            [0,1,2,3,4].map(col => (
              <rect key={`${floor}-${col}`}
                x={248 + col * 44} y={45 + floor * 44}
                width="28" height="28" rx="3"
                fill={darkMode ? '#2563eb' : '#93c5fd'} opacity="0.7"
              />
            ))
          ))}
          {/* Building label */}
          <rect x="265" y="170" width="170" height="36" rx="6" fill={darkMode ? 'rgba(196,151,58,0.3)' : 'rgba(196,151,58,0.2)'} />
          <text x="350" y="193" textAnchor="middle" fill={darkMode ? '#fbbf24' : '#92400e'} fontSize="14" fontWeight="800">ASOSIY BINO</text>

          {/* ENTRANCE arrow + stairs */}
          <polygon points="350,218 338,205 362,205" fill="#16a34a" />
          {/* Stairs symbol */}
          <rect x="328" y="225" width="44" height="8" rx="2" fill="#374151" />
          <rect x="335" y="235" width="30" height="6" rx="2" fill="#4b5563" />
          <rect x="340" y="243" width="20" height="5" rx="2" fill="#6b7280" />
          <text x="350" y="264" textAnchor="middle" fill={darkMode ? '#94a3b8' : '#374151'} fontSize="10" fontWeight="700">ZINALAR</text>
          <text x="350" y="276" textAnchor="middle" fill="#16a34a" fontSize="10" fontWeight="700">ASOSIY KIRISH ↑</text>

          {/* FOOTBALL FIELD (right) */}
          <rect x="490" y="60" width="180" height="200" rx="6" fill={darkMode ? '#14532d' : '#4ade80'} />
          <rect x="490" y="60" width="180" height="200" rx="6" fill="none" stroke="white" strokeWidth="2.5" />
          {/* Center circle */}
          <circle cx="580" cy="160" r="30" fill="none" stroke="white" strokeWidth="1.5" />
          <circle cx="580" cy="160" r="3" fill="white" />
          {/* Center line */}
          <line x1="490" y1="160" x2="670" y2="160" stroke="white" strokeWidth="1.5" />
          {/* Goal areas */}
          <rect x="490" y="130" width="30" height="60" fill="none" stroke="white" strokeWidth="1.5" />
          <rect x="640" y="130" width="30" height="60" fill="none" stroke="white" strokeWidth="1.5" />
          {/* Corner arcs */}
          <path d="M490,60 Q504,60 504,74" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M670,60 Q656,60 656,74" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M490,260 Q504,260 504,246" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M670,260 Q656,260 656,246" fill="none" stroke="white" strokeWidth="1.5" />
          {/* Field label */}
          <text x="580" y="290" textAnchor="middle" fill={darkMode ? '#94a3b8' : '#374151'} fontSize="13" fontWeight="700">FUTBOL MAYDONI</text>

          {/* Compass */}
          <circle cx="660" cy="30" r="18" fill={darkMode ? '#1e293b' : 'white'} stroke="#c4973a" strokeWidth="1.5" />
          <text x="660" y="25" textAnchor="middle" fill="#c4973a" fontSize="10" fontWeight="800">N</text>
          <polygon points="660,14 656,30 660,26 664,30" fill="#c4973a" />

          {/* Road label */}
          <text x="350" y="320" textAnchor="middle" fill={darkMode ? '#9ca3af' : '#4b5563'} fontSize="12" fontWeight="600">KO'CHA (ASOSIY YO'L)</text>
        </svg>
      </div>

      {/* ── BINO HAQIDA + QAVATLAR ── */}
      <div className="resp-grid-2" style={{ marginBottom: 20 }}>
        {/* Bino ma'lumoti */}
        <div style={{ background: card, borderRadius: 14, overflow: 'hidden', border: '1.5px solid rgba(196,151,58,0.15)' }}>
          <div style={{ background: 'linear-gradient(135deg,#c4973a,#b8851e)', padding: '10px 16px' }}>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>🏢 BINO HAQIDA</span>
          </div>
          <div style={{ padding: 14 }}>
            {info.map((it, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0', borderBottom: i < info.length-1 ? '1px solid rgba(128,128,128,0.08)' : 'none' }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{it.icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: muted, fontWeight: 600 }}>{it.label}</div>
                  <div style={{ fontSize: 13, color, fontWeight: 600, marginTop: 1 }}>{it.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Qavatlar */}
        <div style={{ background: card, borderRadius: 14, overflow: 'hidden', border: '1.5px solid rgba(196,151,58,0.15)' }}>
          <div style={{ background: 'linear-gradient(135deg,#c4973a,#b8851e)', padding: '10px 16px' }}>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>📋 QAVATLAR VA AUDITORIYALAR</span>
          </div>
          <div style={{ padding: 14 }}>
            {floors.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, marginBottom: 6, background: sub }}>
                <div style={{ width: 10, height: 36, borderRadius: 4, background: f.color, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 12, color: f.color }}>{f.qavat}</div>
                  <div style={{ fontSize: 12, color, marginTop: 2 }}>{f.desc}</div>
                </div>
                {i === 3 && (
                  <div style={{ background: '#16a34a', color: 'white', fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 10 }}>KIRISH</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── QANDAY KIRISH (4 qadam) ── */}
      <div style={{ background: card, borderRadius: 14, overflow: 'hidden', marginBottom: 20, border: '1.5px solid rgba(196,151,58,0.15)' }}>
        <div style={{ background: 'linear-gradient(135deg,#c4973a,#b8851e)', padding: '10px 16px' }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>🚶 QANDAY KIRISH KERAK — BOSQICHLAR</span>
        </div>
        <div style={{ padding: 14, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {steps.map((s, i) => (
            <div key={i}
              onClick={() => setActiveStep(activeStep === i ? null : i)}
              style={{
                flex: '1 1 140px', background: activeStep === i ? 'linear-gradient(135deg,#c4973a,#d4a84b)' : sub,
                borderRadius: 12, padding: '14px 12px', cursor: 'pointer',
                border: activeStep === i ? '2px solid #c4973a' : '2px solid transparent',
                transition: 'all 0.2s',
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: activeStep === i ? 'rgba(255,255,255,0.3)' : '#c4973a',
                  color: 'white', fontWeight: 800, fontSize: 13,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{s.num}</div>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 13, color: activeStep === i ? 'white' : color, marginBottom: 4 }}>{s.title}</div>
              {activeStep === i && (
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)', lineHeight: 1.5 }}>{s.desc}</div>
              )}
            </div>
          ))}
        </div>
        {activeStep !== null && (
          <div style={{ margin: '0 14px 14px', padding: 12, background: sub, borderRadius: 10, fontSize: 13, color, lineHeight: 1.6 }}>
            💬 {steps[activeStep].desc}
          </div>
        )}
      </div>

      {/* ── FOYDALI MA'LUMOT ── */}
      <div style={{ background: card, borderRadius: 14, overflow: 'hidden', border: '1.5px solid rgba(196,151,58,0.15)' }}>
        <div style={{ background: 'linear-gradient(135deg,#c4973a,#b8851e)', padding: '10px 16px' }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>✅ FOYDALI MA'LUMOT</span>
        </div>
        <div style={{ padding: 14 }}>
          {useful.map((u, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '7px 0', borderBottom: i < useful.length-1 ? '1px solid rgba(128,128,128,0.08)' : 'none' }}>
              <span style={{ color: '#16a34a', fontWeight: 700, fontSize: 16, flexShrink: 0 }}>✓</span>
              <span style={{ fontSize: 13, color, lineHeight: 1.5 }}>{u}</span>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 10, padding: '10px 12px', background: '#fee2e2', borderRadius: 10 }}>
            <span style={{ fontSize: 16, flexShrink: 0 }}>⚠️</span>
            <span style={{ fontSize: 12, color: '#991b1b', fontWeight: 600, lineHeight: 1.5 }}>
              Birinchi marta kelganingizda resepshdan yordam so'rashingiz tavsiya etiladi.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
