import { useState } from 'react';
import { useApp } from './context/AppContext';
import Login from './pages/Login';
import AdminLayout from './admin/AdminLayout';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import BottomNav from './components/BottomNav';
import MoreMenu from './components/MoreMenu';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import Grades from './pages/Grades';
import Teachers from './pages/Teachers';
import News from './pages/News';
import Profile from './pages/Profile';
import Map from './pages/Map';
import Cafeteria from './pages/Cafeteria';
import Documents from './pages/Documents';
import Events from './pages/Events';
import Library from './pages/Library';
import Rooms from './pages/Rooms';
import Sports from './pages/Sports';
import Ranking from './pages/Ranking';
import Council from './pages/Council';
import LostFound from './pages/LostFound';
import Chat from './pages/Chat';
import Settings from './pages/Settings';

const pageTitles = {
  dashboard: { uz: 'Bosh sahifa',         ru: 'Главная',         en: 'Dashboard' },
  schedule:  { uz: 'Dars jadvali',         ru: 'Расписание',      en: 'Schedule' },
  grades:    { uz: 'Baholar',              ru: 'Оценки',          en: 'Grades' },
  teachers:  { uz: "O'qituvchilar",        ru: 'Преподаватели',   en: 'Teachers' },
  news:      { uz: 'Yangiliklar',          ru: 'Новости',         en: 'News' },
  profile:   { uz: 'Profil',              ru: 'Профиль',         en: 'Profile' },
  map:       { uz: 'Kampus xaritasi',      ru: 'Карта кампуса',   en: 'Campus Map' },
  cafeteria: { uz: 'Oshxona',             ru: 'Столовая',        en: 'Cafeteria' },
  documents: { uz: 'Hujjatlar',           ru: 'Документы',       en: 'Documents' },
  events:    { uz: 'Tadbirlar',           ru: 'Мероприятия',     en: 'Events' },
  library:   { uz: 'Kutubxona',           ru: 'Библиотека',      en: 'Library' },
  rooms:     { uz: 'Auditoriyalar',        ru: 'Аудитории',       en: 'Rooms' },
  sports:    { uz: 'Sport',               ru: 'Спорт',           en: 'Sports' },
  ranking:   { uz: 'Reyting',             ru: 'Рейтинг',         en: 'Ranking' },
  council:   { uz: 'Talabalar kengashi',   ru: 'Студсовет',       en: 'Student Council' },
  lostFound: { uz: "Yo'qolgan narsalar",   ru: 'Бюро находок',    en: 'Lost & Found' },
  chat:      { uz: 'Chat',                ru: 'Чат',             en: 'Chat' },
  settings:  { uz: 'Sozlamalar',          ru: 'Настройки',       en: 'Settings' },
};

const pages = {
  dashboard: Dashboard, schedule: Schedule, grades: Grades,
  teachers: Teachers, news: News, profile: Profile,
  map: Map, cafeteria: Cafeteria, documents: Documents,
  events: Events, library: Library, rooms: Rooms,
  sports: Sports, ranking: Ranking, council: Council,
  lostFound: LostFound, chat: Chat, settings: Settings,
};

export default function App() {
  const { user, authLoading, darkMode, lang } = useApp();
  const [activePage, setActivePage] = useState('dashboard');
  const [showMore, setShowMore] = useState(false);

  const bg = darkMode ? '#0f172a' : '#f8f3eb';

  // Firebase auth holati tekshirilmoqda
  if (authLoading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: bg, flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 52, height: 52, background: '#2563eb', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>🎓</div>
      <div style={{ color: '#2563eb', fontWeight: 600, fontSize: 15 }}>Yuklanmoqda...</div>
    </div>
  );

  if (!user) return <Login />;
  if (user.role === 'admin') return <AdminLayout />;

  const PageComponent = pages[activePage] || Dashboard;
  const pageTitle = pageTitles[activePage]?.[lang] || pageTitles[activePage]?.uz || '';

  return (
    <div className="app-layout" style={{ background: bg }}>
      <Sidebar activePage={activePage} onNavigate={setActivePage} dark={darkMode} />

      <div className="main-content">
        <Topbar pageName={pageTitle} onNavigate={setActivePage} />
        <PageComponent onNavigate={setActivePage} />
      </div>

      <BottomNav
        activePage={activePage}
        onNavigate={setActivePage}
        showMore={showMore}
        setShowMore={setShowMore}
      />

      {showMore && (
        <MoreMenu
          onNavigate={setActivePage}
          onClose={() => setShowMore(false)}
        />
      )}
    </div>
  );
}
