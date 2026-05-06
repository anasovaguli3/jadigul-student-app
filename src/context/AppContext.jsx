import { createContext, useContext, useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  doc, setDoc, getDoc, updateDoc,
  collection, getDocs, query, where,
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

// ─── Translations ────────────────────────────────────────────────────────────
const translations = {
  uz: {
    appName:'Campus Student App',login:'Kirish',logout:'Chiqish',email:'Elektron pochta',password:'Parol',emailPlaceholder:'talaba@university.uz',loginBtn:'Kirish',dashboard:'Bosh sahifa',schedule:'Dars jadvali',grades:'Baholar',teachers:"O'qituvchilar",news:'Yangiliklar',profile:'Profil',map:'Kampus xaritasi',cafeteria:'Oshxona',documents:'Hujjatlar',events:'Tadbirlar',library:'Kutubxona',rooms:'Auditoriyalar',sports:'Sport',ranking:'Reyting',council:'Talabalar kengashi',lostFound:"Yo'qolgan narsalar",chat:'Chat',settings:'Sozlamalar',notifications:'Bildirishnomalar',darkMode:"Qorong'u mavzu",language:'Til',welcome:'Xush kelibsiz',today:'Bugun',week:'Hafta',month:'Oy',search:'Qidirish',book:'Bron qilish',cancel:'Bekor qilish',submit:'Yuborish',status:'Holat',pending:'Kutilmoqda',approved:'Tasdiqlandi',rejected:'Rad etildi',noData:"Ma'lumot yo'q",loading:'Yuklanmoqda...',save:'Saqlash',edit:'Tahrirlash',delete:"O'chirish",viewAll:"Hammasini ko'rish",academic_debt:'Akademik qarzdorlik',gpa:'GPA',credits:'Kreditlar',semester:'Semestr',subject:'Fan',grade:'Baho',attendance:'Davomad',vote:'Ovoz berish',register:"Ro'yxatdan o'tish",loginError:"Email yoki parol noto'g'ri",loginHint:'University email bilan kiring',homeDebt:'Sizda akademik qarzdorlik bor!',noDebt:"Akademik qarzdorlik yo'q",menuToday:'Bugungi menyu',preOrder:'Oldindan buyurtma',bookRoom:'Auditoriya bron qilish',searchBooks:'Kitob qidirish',requestDoc:"Hujjat so'rash",docStatus:'Hujjat holati',allFeatures:'Barcha imkoniyatlar',
  },
  ru: {
    appName:'Кампус Студент',login:'Войти',logout:'Выйти',email:'Электронная почта',password:'Пароль',emailPlaceholder:'student@university.uz',loginBtn:'Войти',dashboard:'Главная',schedule:'Расписание',grades:'Оценки',teachers:'Преподаватели',news:'Новости',profile:'Профиль',map:'Карта кампуса',cafeteria:'Столовая',documents:'Документы',events:'Мероприятия',library:'Библиотека',rooms:'Аудитории',sports:'Спорт',ranking:'Рейтинг',council:'Студсовет',lostFound:'Бюро находок',chat:'Чат',settings:'Настройки',notifications:'Уведомления',darkMode:'Тёмная тема',language:'Язык',welcome:'Добро пожаловать',today:'Сегодня',week:'Неделя',month:'Месяц',search:'Поиск',book:'Забронировать',cancel:'Отмена',submit:'Отправить',status:'Статус',pending:'Ожидание',approved:'Одобрено',rejected:'Отклонено',noData:'Нет данных',loading:'Загрузка...',save:'Сохранить',edit:'Редактировать',delete:'Удалить',viewAll:'Смотреть все',academic_debt:'Академическая задолженность',gpa:'GPA',credits:'Кредиты',semester:'Семестр',subject:'Предмет',grade:'Оценка',attendance:'Посещаемость',vote:'Голосовать',register:'Записаться',loginError:'Неверный email или пароль',loginHint:'Войдите с университетским email',homeDebt:'У вас есть академическая задолженность!',noDebt:'Академических задолженностей нет',menuToday:'Меню на сегодня',preOrder:'Предзаказ',bookRoom:'Бронь аудитории',searchBooks:'Поиск книг',requestDoc:'Запрос документа',docStatus:'Статус документа',allFeatures:'Все функции',
  },
  en: {
    appName:'Campus Student App',login:'Login',logout:'Logout',email:'Email',password:'Password',emailPlaceholder:'student@university.uz',loginBtn:'Sign In',dashboard:'Dashboard',schedule:'Schedule',grades:'Grades',teachers:'Teachers',news:'News',profile:'Profile',map:'Campus Map',cafeteria:'Cafeteria',documents:'Documents',events:'Events',library:'Library',rooms:'Study Rooms',sports:'Sports',ranking:'Ranking',council:'Student Council',lostFound:'Lost & Found',chat:'Chat',settings:'Settings',notifications:'Notifications',darkMode:'Dark Mode',language:'Language',welcome:'Welcome',today:'Today',week:'Week',month:'Month',search:'Search',book:'Book',cancel:'Cancel',submit:'Submit',status:'Status',pending:'Pending',approved:'Approved',rejected:'Rejected',noData:'No data',loading:'Loading...',save:'Save',edit:'Edit',delete:'Delete',viewAll:'View All',academic_debt:'Academic Debt',gpa:'GPA',credits:'Credits',semester:'Semester',subject:'Subject',grade:'Grade',attendance:'Attendance',vote:'Vote',register:'Register',loginError:'Invalid email or password',loginHint:'Sign in with your university email',homeDebt:'You have academic debt!',noDebt:'No academic debt',menuToday:"Today's Menu",preOrder:'Pre-Order',bookRoom:'Book Room',searchBooks:'Search Books',requestDoc:'Request Document',docStatus:'Document Status',allFeatures:'All Features',
  }
};

const ADMIN_EMAIL = 'admin@campus.uz';
const ADMIN_PASS  = 'admin123';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user,        setUser]        = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [darkMode,    setDarkMode]    = useState(false);
  const [lang,        setLang]        = useState('uz');
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'schedule', message: { uz: "Ertaga Fizika darsi 308-xonaga ko'chirildi", ru: 'Завтра физика перенесена в 308 аудиторию', en: 'Tomorrow Physics moved to room 308' }, read: false, time: '08:30' },
    { id: 2, type: 'news',     message: { uz: 'Ochiq eshiklar kuni: 15-may, 2025', ru: 'День открытых дверей: 15 мая 2025', en: 'Open Doors Day: May 15, 2025' }, read: true,  time: 'Kecha' },
    { id: 3, type: 'event',    message: { uz: "Talabalar olimpiadasi ro'yxatga olish boshlandi", ru: 'Открыта регистрация на олимпиаду', en: 'Student Olympiad registration started' }, read: true, time: '2 kun oldin' },
  ]);

  const t = translations[lang] || translations.uz;

  // ── Firebase Auth state listener ──────────────────────────────────────────
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const snap = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (snap.exists()) {
            setUser({ uid: firebaseUser.uid, ...snap.data() });
          } else {
            setUser({ uid: firebaseUser.uid, email: firebaseUser.email });
          }
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    document.body.style.background = darkMode ? '#0f172a' : '#f1f5f9';
    document.body.style.color      = darkMode ? '#e2e8f0' : '#1e293b';
  }, [darkMode]);

  // ── Register ──────────────────────────────────────────────────────────────
  const register = async ({ firstName, lastName, email, password, faculty, year, studentId, phone, group }) => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const profile = {
        name:      `${firstName} ${lastName}`,
        firstName, lastName, email,
        phone:     phone     || '',
        faculty:   faculty   || 'Kompyuter Fanlari',
        year:      Number(year) || 1,
        group:     group     || '',
        studentId: studentId || `CS-${new Date().getFullYear()}-${String(Math.floor(Math.random()*9000)+1000)}`,
        role:      'student',
        gpa: 0, credits: 0, grades: [], avatar: null,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, 'users', cred.user.uid), profile);
      return { ok: true };
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        return { ok: false, error: "Bu email allaqachon ro'yxatdan o'tgan" };
      }
      return { ok: false, error: err.message };
    }
  };

  // ── Login ─────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    try {
      // Admin: Firebase Auth account yaratish (birinchi marta)
      if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (e) {
          if (e.code === 'auth/user-not-found' || e.code === 'auth/invalid-credential' || e.code === 'auth/invalid-login-credentials') {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            await setDoc(doc(db, 'users', cred.user.uid), {
              name: 'Administrator', email, role: 'admin', createdAt: new Date().toISOString(),
            });
          } else throw e;
        }
        return { ok: true };
      }
      await signInWithEmailAndPassword(auth, email, password);
      return { ok: true };
    } catch (err) {
      const codes = ['auth/user-not-found','auth/wrong-password','auth/invalid-credential','auth/invalid-login-credentials'];
      if (codes.includes(err.code)) return { ok: false, error: "Email yoki parol noto'g'ri" };
      return { ok: false, error: err.message };
    }
  };

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // ── Admin: talaba ma'lumotlarini yangilash (uid bo'yicha) ─────────────────
  const updateStudent = async (uid, updates) => {
    try {
      await updateDoc(doc(db, 'users', uid), updates);
      // Agar joriy foydalanuvchi shu talaba bo'lsa — state ni yangilash
      if (user?.uid === uid) {
        setUser(prev => ({ ...prev, ...updates }));
      }
    } catch (err) {
      console.error('updateStudent error:', err);
    }
  };

  // ── Admin: barcha talabalar ───────────────────────────────────────────────
  const getAllStudents = async () => {
    const q    = query(collection(db, 'users'), where('role', '==', 'student'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
  };

  // ── Profil yangilash (talaba o'zi) ────────────────────────────────────────
  const updateProfile = async (updates) => {
    if (!user?.uid) return;
    await updateDoc(doc(db, 'users', user.uid), updates);
    setUser(prev => ({ ...prev, ...updates }));
  };

  // ── Notifications ─────────────────────────────────────────────────────────
  const markNotifRead  = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const addNotification = (notif) => setNotifications(prev => [{ id: Date.now(), read: false, time: 'Hozir', ...notif }, ...prev]);

  return (
    <AppContext.Provider value={{
      user, authLoading,
      login, register, logout, updateProfile,
      updateStudent, getAllStudents,
      darkMode, setDarkMode,
      lang, setLang,
      t, translations,
      notifications, markNotifRead, addNotification,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
