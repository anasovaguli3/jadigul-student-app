import { useState } from 'react';
import { useApp } from '../context/AppContext';

const faculties = [
  'Kompyuter Fanlari',
  'Axborot Tizimlari',
  'Elektron Tijorat',
  'Telekommunikatsiya',
  'Sun\'iy Intellekt',
  'Kiberxavfsizlik',
];

// Guruh raqami uchun yil prefiksi: 2 kurs 2026 yilda = 2024 yilda kirgan = "24"
const getGroupPrefix = (year) => {
  const currentYear = new Date().getFullYear();
  const enrollYear = currentYear - (Number(year) - 1);
  return String(enrollYear).slice(-2);
};

export default function Login() {
  const { login, register, lang, setLang } = useApp();
  const [tab, setTab] = useState('login');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    password: '', confirm: '', faculty: faculties[0], year: '1', studentId: '', group: ''
  });
  const [regError, setRegError] = useState('');
  const [regLoading, setRegLoading] = useState(false);

  const set = (key) => (e) => {
    const val = e.target.value;
    setForm(p => {
      const next = { ...p, [key]: val };
      // Year o'zgarganda guruh prefiksi auto-yangilanadi
      if (key === 'year') {
        const prefix = getGroupPrefix(val);
        const existing = p.group;
        // Agar foydalanuvchi hali o'zi narsani yozmagan bo'lsa yoki eski prefiks bilan boshlagan bo'lsa
        const oldPrefix = getGroupPrefix(p.year);
        if (!existing || existing === `${oldPrefix}-` || existing.startsWith(`${oldPrefix}-`)) {
          next.group = `${prefix}-`;
        }
      }
      return next;
    });
    setRegError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    const res = await login(loginEmail, loginPassword);
    if (!res.ok) setLoginError(res.error);
    setLoginLoading(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegError('');

    if (!form.firstName.trim() || !form.lastName.trim()) {
      setRegError('Ism va familiya to\'ldirilishi shart'); return;
    }
    if (!form.email.includes('@')) {
      setRegError('To\'g\'ri email kiriting'); return;
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      setRegError('Telefon raqamini to\'g\'ri kiriting'); return;
    }
    if (!form.group.trim()) {
      setRegError('Guruh raqamini kiriting (masalan: 24-403)'); return;
    }
    if (form.password.length < 6) {
      setRegError('Parol kamida 6 ta belgi bo\'lishi kerak'); return;
    }
    if (form.password !== form.confirm) {
      setRegError('Parollar mos kelmaydi'); return;
    }

    setRegLoading(true);
    const res = await register({
      firstName: form.firstName.trim(),
      lastName:  form.lastName.trim(),
      email:     form.email,
      password:  form.password,
      faculty:   form.faculty || faculties[0],
      year:      Number(form.year),
      studentId: form.studentId.trim(),
      phone:     form.phone.trim(),
      group:     form.group.trim(),
    });
    if (!res.ok) setRegError(res.error);
    setRegLoading(false);
  };

  const labels = {
    uz: {
      login: 'Kirish', register: 'Ro\'yxatdan o\'tish',
      firstName: 'Ism', lastName: 'Familiya', email: 'Email',
      phone: 'Telefon raqami', password: 'Parol', confirm: 'Parolni tasdiqlang',
      faculty: 'Fakultet', year: 'Kurs', studentId: 'Talaba ID',
      group: 'Guruh raqami',
      loginBtn: 'Kirish', registerBtn: 'Ro\'yxatdan o\'tish',
      haveAcc: 'Hisobingiz bormi?', noAcc: 'Hisobingiz yo\'qmi?',
      hint: 'University email bilan kiring',
    },
    ru: {
      login: 'Войти', register: 'Регистрация',
      firstName: 'Имя', lastName: 'Фамилия', email: 'Email',
      phone: 'Номер телефона', password: 'Пароль', confirm: 'Повторите пароль',
      faculty: 'Факультет', year: 'Курс', studentId: 'ID студента',
      group: 'Номер группы',
      loginBtn: 'Войти', registerBtn: 'Зарегистрироваться',
      haveAcc: 'Уже есть аккаунт?', noAcc: 'Нет аккаунта?',
      hint: 'Войдите с университетским email',
    },
    en: {
      login: 'Login', register: 'Register',
      firstName: 'First Name', lastName: 'Last Name', email: 'Email',
      phone: 'Phone Number', password: 'Password', confirm: 'Confirm Password',
      faculty: 'Faculty', year: 'Year', studentId: 'Student ID',
      group: 'Group Number',
      loginBtn: 'Sign In', registerBtn: 'Create Account',
      haveAcc: 'Already have an account?', noAcc: 'Don\'t have an account?',
      hint: 'Sign in with your university email',
    },
  };
  const L = labels[lang] || labels.uz;

  const inp  = { color: '#1e293b', background: '#faf6ef', borderColor: '#e8dfc9' };
  const sel  = { color: '#1e293b', background: '#faf6ef', borderColor: '#e8dfc9' };
  const gold = '#c4973a';

  /* ── Til tanlash (ikkala sahifada ham) ── */
  const LangBar = () => (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
      {['uz','ru','en'].map(l => (
        <button key={l} onClick={() => setLang(l)} style={{
          padding: '5px 14px', borderRadius: 20, fontSize: 12, cursor: 'pointer',
          background: lang === l ? gold : 'rgba(196,151,58,0.12)',
          color: lang === l ? 'white' : gold, border: 'none', fontWeight: 600,
          transition: 'all 0.2s',
        }}>
          {l === 'uz' ? '🇺🇿 UZ' : l === 'ru' ? '🇷🇺 RU' : '🇬🇧 EN'}
        </button>
      ))}
    </div>
  );

  /* ══════════════ LOGIN sahifasi — Rasm 2 uslubi ══════════════ */
  if (tab === 'login') return (
    <div className="login-page">
      <div className="login-card">

        {/* Logo — katta doira ichida 🎓 */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 90, height: 90,
            background: 'linear-gradient(145deg, #fde8c0, #fdf3e3)',
            borderRadius: '50%', margin: '0 auto 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 44, boxShadow: '0 8px 24px rgba(196,151,58,0.25)',
          }}>🎓</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 4 }}>
            Campus Student App
          </h1>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>{L.hint}</p>
        </div>

        {/* Xato */}
        {loginError && (
          <div style={{ background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: 10, fontSize: 13, marginBottom: 16 }}>
            ⚠️ {loginError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label" style={{ color: '#6b7280', fontWeight: 600 }}>{L.email}</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>✉️</span>
              <input className="form-input" type="email" required
                placeholder="talaba@university.uz"
                value={loginEmail}
                onChange={e => { setLoginEmail(e.target.value); setLoginError(''); }}
                style={{ ...inp, paddingLeft: 42, borderRadius: 12, height: 48 }}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" style={{ color: '#6b7280', fontWeight: 600 }}>{L.password}</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔒</span>
              <input className="form-input" type="password" required
                placeholder="••••••••"
                value={loginPassword}
                onChange={e => { setLoginPassword(e.target.value); setLoginError(''); }}
                style={{ ...inp, paddingLeft: 42, borderRadius: 12, height: 48 }}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-golden btn-full"
            style={{ height: 50, fontSize: 15, borderRadius: 12, marginTop: 4 }}
            disabled={loginLoading}>
            {loginLoading ? '⏳ ...' : L.loginBtn}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#f0ece6' }} />
          <span style={{ fontSize: 12, color: '#c4b89a' }}>yoki</span>
          <div style={{ flex: 1, height: 1, background: '#f0ece6' }} />
        </div>

        <p style={{ textAlign: 'center', fontSize: 14, color: '#6b7280' }}>
          {L.noAcc}{' '}
          <span
            style={{ color: gold, cursor: 'pointer', fontWeight: 700 }}
            onClick={() => { setTab('register'); setLoginError(''); }}>
            {L.register} →
          </span>
        </p>

        <LangBar />
      </div>
    </div>
  );

  /* ══════════════ REGISTER sahifasi — Rasm 3 uslubi ══════════════ */
  return (
    <div className="register-page">
      <div className="register-container">

      {/* Yuqori — qoramtir header, 🎓 emblema */}
      <div className="register-header">
        <div style={{
          width: 64, height: 64,
          background: 'linear-gradient(135deg, #c4973a, #d4a84b)',
          borderRadius: 18, margin: '0 auto 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 30, boxShadow: '0 6px 20px rgba(196,151,58,0.4)',
        }}>🎓</div>
        <div style={{ color: 'white', fontWeight: 800, fontSize: 20 }}>Campus Student App</div>
        <div style={{ color: '#94a3b8', fontSize: 13, marginTop: 4 }}>
          Yangi hisob yaratish
        </div>
      </div>

      {/* Oq panel — pastdan slayd */}
      <div className="register-panel">
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginBottom: 4, paddingTop: 8 }}>
          {L.register}
        </h2>
        <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 20 }}>
          Ma'lumotlaringizni to'ldiring
        </p>

        {regError && (
          <div style={{ background: '#fee2e2', color: '#991b1b', padding: '10px 14px', borderRadius: 10, fontSize: 13, marginBottom: 16 }}>
            ⚠️ {regError}
          </div>
        )}

        <form onSubmit={handleRegister}>
          {/* Ism / Familiya */}
          <div className="resp-grid-2" style={{ gap: 12 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.firstName}</label>
              <input className="form-input" required placeholder="Alisher" value={form.firstName} onChange={set('firstName')} style={inp} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.lastName}</label>
              <input className="form-input" required placeholder="Karimov" value={form.lastName} onChange={set('lastName')} style={inp} />
            </div>
          </div>

          {/* Email / Telefon */}
          <div className="resp-grid-2" style={{ gap: 12, marginTop: 12 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.email}</label>
              <input className="form-input" type="email" required placeholder="talaba@university.uz" value={form.email} onChange={set('email')} style={inp} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.phone}</label>
              <input className="form-input" type="tel" required placeholder="+998 90 123 45 67" value={form.phone} onChange={set('phone')} style={inp} />
            </div>
          </div>

          {/* Fakultet / Kurs */}
          <div className="resp-grid-2" style={{ gap: 12, marginTop: 12 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.faculty}</label>
              <select className="form-select" value={form.faculty} onChange={set('faculty')} style={sel}>
                {faculties.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.year}</label>
              <select className="form-select" value={form.year} onChange={set('year')} style={sel}>
                {[1,2,3,4].map(y => <option key={y} value={y}>{y}-kurs</option>)}
              </select>
            </div>
          </div>

          {/* Guruh / Talaba ID */}
          <div className="resp-grid-2" style={{ gap: 12, marginTop: 12 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>
                {L.group}
                <span style={{ color: '#c4b89a', fontWeight: 400, marginLeft: 4, fontSize: 11 }}>({getGroupPrefix(form.year)}-XXX)</span>
              </label>
              <input className="form-input" required placeholder={`${getGroupPrefix(form.year)}-403`} value={form.group} onChange={set('group')} style={inp} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ color: '#6b7280' }}>{L.studentId}</label>
              <input className="form-input" placeholder="CS-2024-0001" value={form.studentId} onChange={set('studentId')} style={inp} />
            </div>
          </div>

          {/* Parol */}
          <div className="form-group" style={{ marginTop: 12 }}>
            <label className="form-label" style={{ color: '#6b7280' }}>{L.password}</label>
            <input className="form-input" type="password" required placeholder="Kamida 6 ta belgi" value={form.password} onChange={set('password')} style={inp} />
          </div>
          <div className="form-group">
            <label className="form-label" style={{ color: '#6b7280' }}>{L.confirm}</label>
            <input className="form-input" type="password" required placeholder="Parolni qaytaring" value={form.confirm} onChange={set('confirm')} style={inp} />
          </div>

          <button type="submit" className="btn btn-golden btn-full"
            style={{ height: 50, fontSize: 15, borderRadius: 12, marginTop: 4 }}
            disabled={regLoading}>
            {regLoading ? '⏳ ...' : L.registerBtn}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 14, color: '#6b7280', marginTop: 16 }}>
          {L.haveAcc}{' '}
          <span style={{ color: gold, cursor: 'pointer', fontWeight: 700 }}
            onClick={() => { setTab('login'); setRegError(''); }}>
            {L.login} →
          </span>
        </p>

        <LangBar />
      </div>
      </div>
    </div>
  );
}
