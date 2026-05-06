import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { GROQ_API_KEY } from '../config';

const SYSTEM = `Siz talabalar uchun anonim maslahat beruvchi yordamchisiz. Foydalanuvchi o'zini yashirgan holda muammolarini baham ko'radi.

Qoidalar:
- Doimo o'zbek tilida javob bering
- Iliq, tushunuvchan va qo'llab-quvvatlovchi bo'ling
- Hukm chiqarmang, tanqid qilmang
- Amaliy maslahat bering
- Kerak bo'lsa psixolog yoki dekanatga murojaat etishni tavsiya qiling
- Qisqa va aniq javob bering — 3–5 jumlada
- Emoji ishlating, lekin ko'p emas

Mavzular: o'qish stressi, imtihon, o'qituvchi bilan muammo, do'stlar, sevgi, oila, uy sog'inch, moliyaviy muammo, kelajak, yolg'izlik.`;

const facultyShort = {
  'Kompyuter Fanlari':  'KF',
  'Axborot Tizimlari':  'AT',
  'Elektron Tijorat':   'ET',
  'Telekommunikatsiya': 'TK',
  "Sun'iy Intellekt":   'SI',
  'Kiberxavfsizlik':    'KX',
};

const NOW = () => new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

const askClaude = async (history) => {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: SYSTEM },
        ...history,
      ],
      max_tokens: 512,
      temperature: 0.7,
    }),
  });
  if (!res.ok) throw new Error('API xatosi');
  const data = await res.json();
  return data.choices[0].message.content;
};

export default function Chat() {
  const { t, darkMode, user, getAllStudents } = useApp();
  const [activeRoom, setActiveRoom] = useState('my_year');
  const [messages,   setMessages]   = useState({
    my_year:  [],
    general:  [],
    friends:  [],
    anon: [
      {
        id: 1, sender: 'Maslahatchi', isBot: true, isMine: false, time: NOW(),
        text: "Salom 💙 Bu yerda to'liq anonim — hech kim kimligingizni bilmaydi.\n\nO'qish, stress, munosabatlar, kelajak yoki boshqa har qanday narsani yozishingiz mumkin. Tinglaymen va maslahat beraman.",
      }
    ],
  });
  const [anonHistory, setAnonHistory] = useState([]);
  const [input,       setInput]       = useState('');
  const [yearCount,   setYearCount]   = useState(0);
  const [botTyping,   setBotTyping]   = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!user?.year) return;
    getAllStudents().then(all =>
      setYearCount(all.filter(s => Number(s.year) === Number(user.year)).length)
    );
  }, [user?.year]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, botTyping]);

  const short      = facultyShort[user?.faculty] || 'KF';
  const myRoomName = `${short} ${user?.year || 1}-kurs guruh`;

  const chatRooms = [
    { id: 'my_year',  name: myRoomName,    icon: '👥', members: yearCount },
    { id: 'general',  name: 'Umumiy chat', icon: '🏫', members: null },
    { id: 'friends',  name: "Do'stlar",    icon: '🤝', members: null },
    { id: 'anon',     name: 'Anonim',      icon: '💙', members: null },
  ];

  const card   = darkMode ? '#1e293b' : '#ffffff';
  const sub    = darkMode ? '#0f172a' : '#f8fafc';
  const color  = darkMode ? '#e2e8f0' : '#1e293b';
  const muted  = darkMode ? '#94a3b8' : '#64748b';
  const border = `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`;

  const currentRoom     = chatRooms.find(r => r.id === activeRoom);
  const currentMessages = messages[activeRoom] || [];
  const isAnon = activeRoom === 'anon';

  const send = async (e) => {
    e.preventDefault();
    if (!input.trim() || botTyping) return;
    const text = input.trim();
    setInput('');

    const userMsg = {
      id: Date.now(),
      sender: isAnon ? 'Anonim' : (user?.name?.split(' ')[0] || 'Men'),
      text, time: NOW(), isMine: true,
    };
    setMessages(prev => ({ ...prev, [activeRoom]: [...(prev[activeRoom] || []), userMsg] }));

    // Anonim xonada Claude javob beradi
    if (isAnon) {
      const newHistory = [...anonHistory, { role: 'user', content: text }];
      setAnonHistory(newHistory);
      setBotTyping(true);
      try {
        const reply = await askClaude(newHistory);
        const botMsg = {
          id: Date.now() + 1,
          sender: 'Maslahatchi', isBot: true, isMine: false, time: NOW(),
          text: reply,
        };
        setMessages(prev => ({ ...prev, anon: [...(prev.anon || []), botMsg] }));
        setAnonHistory(prev => [...prev, { role: 'assistant', content: reply }]);
      } catch {
        setMessages(prev => ({
          ...prev,
          anon: [...(prev.anon || []), {
            id: Date.now() + 1, sender: 'Maslahatchi', isBot: true, isMine: false, time: NOW(),
            text: "⚠️ Hozircha ulanishda muammo bor. Keyinroq urinib ko'ring.",
          }]
        }));
      }
      setBotTyping(false);
    }
  };

  const renderText = (text) =>
    text.split('\n').map((line, i) => (
      <span key={i}>
        {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={j}>{part.slice(2, -2)}</strong>
            : part
        )}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    ));

  return (
    <div className="page-container" style={{ padding: '0 24px 24px', maxWidth: '100%' }}>
      <h1 className="page-title" style={{ color, padding: '24px 0 16px' }}>{t.chat}</h1>

      <div className="chat-layout" style={{ border, borderRadius: 12, overflow: 'hidden', background: card }}>

        {/* Xonalar */}
        <div className="chat-list" style={{ background: sub }}>
          {chatRooms.map(room => (
            <div key={room.id}
              className={`chat-item ${activeRoom === room.id ? 'active' : ''}`}
              style={{ color }}
              onClick={() => setActiveRoom(room.id)}>
              <div style={{ fontSize: 20, marginBottom: 3 }}>{room.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 12, lineHeight: 1.3 }}>{room.name}</div>
              {room.members !== null && <div style={{ fontSize: 10, color: muted }}>{room.members} a'zo</div>}
              {room.id === 'anon' && <div style={{ fontSize: 9, color: '#6366f1', fontWeight: 700, marginTop: 1 }}>AI maslahat</div>}
            </div>
          ))}
        </div>

        {/* Chat maydoni */}
        <div className="chat-main">
          {/* Sarlavha */}
          <div style={{ padding: '12px 16px', borderBottom: border, display: 'flex', gap: 10, alignItems: 'center', background: isAnon ? (darkMode ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.04)') : 'transparent' }}>
            <span style={{ fontSize: 22 }}>{currentRoom?.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color, display: 'flex', alignItems: 'center', gap: 8 }}>
                {currentRoom?.name}
                {isAnon && (
                  <span style={{ fontSize: 10, background: '#ede9fe', color: '#6d28d9', padding: '2px 8px', borderRadius: 10, fontWeight: 700 }}>
                    Anonim · AI maslahat
                  </span>
                )}
              </div>
              <div style={{ fontSize: 11, color: muted }}>
                {isAnon ? "Hech kim kimligingizni bilmaydi — xavfsiz gaplashing" : `${currentRoom?.name}`}
              </div>
            </div>
          </div>

          {/* Xabarlar */}
          <div className="chat-messages">
            {!isAnon && currentMessages.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: muted }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>💬</div>
                <div style={{ fontSize: 13 }}>Hali xabar yo'q. Birinchi bo'lib yozing!</div>
              </div>
            )}

            {currentMessages.map(msg => (
              <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.isMine ? 'flex-end' : 'flex-start', marginBottom: 12 }}>
                {!msg.isMine && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 4, marginBottom: 3 }}>
                    {msg.isBot && (
                      <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>💙</div>
                    )}
                    <span style={{ fontSize: 11, color: msg.isBot ? '#6366f1' : muted, fontWeight: msg.isBot ? 700 : 400 }}>
                      {msg.sender}
                    </span>
                  </div>
                )}
                <div className={`msg-bubble ${msg.isMine ? 'msg-mine' : 'msg-other'}`}
                  style={{
                    ...(!msg.isMine ? {
                      background: msg.isBot
                        ? (darkMode ? '#1e1a3a' : '#f5f3ff')
                        : (darkMode ? '#334155' : '#f1f5f9'),
                      color,
                      border: msg.isBot ? '1px solid rgba(99,102,241,0.2)' : 'none',
                    } : {}),
                    maxWidth: '82%', lineHeight: 1.65,
                  }}>
                  {renderText(msg.text)}
                </div>
                <div style={{ fontSize: 10, color: muted, marginTop: 2, [msg.isMine ? 'marginRight' : 'marginLeft']: 4 }}>
                  {msg.time}
                </div>
              </div>
            ))}

            {botTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>💙</div>
                <div style={{ background: darkMode ? '#1e1a3a' : '#f5f3ff', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 16, padding: '10px 14px', display: 'flex', gap: 5, alignItems: 'center' }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#6366f1', animation: `dotBounce 1.2s ${i * 0.2}s infinite ease-in-out` }} />
                  ))}
                </div>
                <span style={{ fontSize: 11, color: muted }}>Javob yozmoqda...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Kiritish */}
          <form className="chat-input-row" onSubmit={send}>
            <input
              className="form-input"
              placeholder={isAnon ? "Anonim yozing — kimligingiz ko'rinmaydi..." : "Xabar yozing..."}
              value={input}
              onChange={e => setInput(e.target.value)}
              style={{ color }}
              disabled={botTyping}
            />
            <button type="submit"
              className={`btn ${isAnon ? '' : 'btn-golden'}`}
              style={{
                padding: '10px 16px', flexShrink: 0,
                ...(isAnon ? { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: 'white', border: 'none', borderRadius: 8 } : {})
              }}
              disabled={!input.trim() || botTyping}>
              {botTyping ? '⏳' : '➤'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes dotBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.6; }
          30% { transform: translateY(-7px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
