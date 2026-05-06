export const scheduleData = {
  monday: [
    { id: 1, subject: 'Matematik Tahlil', teacher: 'Prof. Qodirov', room: '201-A', time: '08:00-09:30', type: 'lecture' },
    { id: 2, subject: 'Algoritmlar', teacher: 'Dos. Rahimov', room: 'Lab-3', time: '09:45-11:15', type: 'lab' },
    { id: 3, subject: 'Ingliz tili', teacher: 'O\'q. Yusupova', room: '305', time: '11:30-13:00', type: 'seminar' },
    { id: 4, subject: 'Fizika', teacher: 'Prof. Nazarov', room: '308', time: '14:00-15:30', type: 'lecture' },
  ],
  tuesday: [
    { id: 5, subject: 'Dasturlash asoslari', teacher: 'Dos. Karimov', room: 'Lab-1', time: '08:00-09:30', type: 'lab' },
    { id: 6, subject: 'Ma\'lumotlar bazasi', teacher: 'Prof. Toshmatov', room: '210', time: '09:45-11:15', type: 'lecture' },
    { id: 7, subject: 'Matematik Tahlil', teacher: 'Prof. Qodirov', room: '201-A', time: '13:00-14:30', type: 'seminar' },
  ],
  wednesday: [
    { id: 8, subject: 'Fizika', teacher: 'Prof. Nazarov', room: 'Lab-5', time: '08:00-09:30', type: 'lab' },
    { id: 9, subject: 'Algoritmlar', teacher: 'Dos. Rahimov', room: '215', time: '10:00-11:30', type: 'lecture' },
    { id: 10, subject: 'Kompyuter tarmoqlari', teacher: 'Dos. Mirzayev', room: 'Lab-2', time: '13:00-14:30', type: 'lab' },
  ],
  thursday: [
    { id: 11, subject: 'Ma\'lumotlar bazasi', teacher: 'Prof. Toshmatov', room: 'Lab-4', time: '08:00-09:30', type: 'lab' },
    { id: 12, subject: 'Kompyuter tarmoqlari', teacher: 'Dos. Mirzayev', room: '220', time: '10:00-11:30', type: 'lecture' },
    { id: 13, subject: 'Ingliz tili', teacher: 'O\'q. Yusupova', room: '305', time: '14:00-15:30', type: 'seminar' },
  ],
  friday: [
    { id: 14, subject: 'Dasturlash asoslari', teacher: 'Dos. Karimov', room: '210', time: '09:00-10:30', type: 'lecture' },
    { id: 15, subject: 'Matematik Tahlil', teacher: 'Prof. Qodirov', room: '201-A', time: '11:00-12:30', type: 'seminar' },
  ],
};

export const gradesData = [
  { id: 1, subject: 'Matematik Tahlil', credits: 5, grade: 72, letterGrade: 'C', attendance: 85, hasDebt: false },
  { id: 2, subject: 'Algoritmlar', credits: 4, grade: 88, letterGrade: 'B+', attendance: 92, hasDebt: false },
  { id: 3, subject: 'Fizika', credits: 4, grade: 45, letterGrade: 'F', attendance: 70, hasDebt: true },
  { id: 4, subject: 'Dasturlash asoslari', credits: 5, grade: 95, letterGrade: 'A', attendance: 98, hasDebt: false },
  { id: 5, subject: 'Ma\'lumotlar bazasi', credits: 4, grade: 80, letterGrade: 'B', attendance: 88, hasDebt: false },
  { id: 6, subject: 'Kompyuter tarmoqlari', credits: 3, grade: 55, letterGrade: 'D', attendance: 75, hasDebt: true },
  { id: 7, subject: 'Ingliz tili', credits: 3, grade: 91, letterGrade: 'A-', attendance: 95, hasDebt: false },
];

export const teachersData = [
  { id: 1, name: 'Prof. Sardor Qodirov', subject: 'Matematik Tahlil', email: 'qodirov@uni.uz', phone: '+998 90 123 45 67', room: '204', hours: 'Du-Cho: 10:00-12:00', photo: null, rating: 4.8 },
  { id: 2, name: 'Dos. Jamshid Rahimov', subject: 'Algoritmlar va Dasturlash', email: 'rahimov@uni.uz', phone: '+998 91 234 56 78', room: '215', hours: 'Se-Pa: 14:00-16:00', photo: null, rating: 4.6 },
  { id: 3, name: 'Prof. Bahodir Nazarov', subject: 'Fizika', email: 'nazarov@uni.uz', phone: '+998 93 345 67 89', room: '308', hours: 'Du-Ju: 09:00-11:00', photo: null, rating: 4.2 },
  { id: 4, name: 'Dos. Ulugbek Karimov', subject: 'Dasturlash asoslari', email: 'karimov@uni.uz', phone: '+998 94 456 78 90', room: 'Lab-1', hours: 'Chi-Ju: 13:00-15:00', photo: null, rating: 4.9 },
  { id: 5, name: 'Prof. Dilshod Toshmatov', subject: 'Ma\'lumotlar bazasi', email: 'toshmatov@uni.uz', phone: '+998 95 567 89 01', room: '210', hours: 'Se-Chi: 11:00-13:00', photo: null, rating: 4.7 },
  { id: 6, name: 'Dos. Sherzod Mirzayev', subject: 'Kompyuter tarmoqlari', email: 'mirzayev@uni.uz', phone: '+998 97 678 90 12', room: '220', hours: 'Du-Se: 15:00-17:00', photo: null, rating: 4.5 },
  { id: 7, name: 'O\'q. Nilufar Yusupova', subject: 'Ingliz tili', email: 'yusupova@uni.uz', phone: '+998 99 789 01 23', room: '305', hours: 'Pa-Ju: 10:00-12:00', photo: null, rating: 4.8 },
];

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
};
const daysLater = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
};

export const newsData = [
  { id: 1, title: "Ochiq eshiklar kuni — " + daysLater(26).slice(0,7).replace('-', '-'), body: "Universitetimiz kelgusi oy abituriyentlar va ota-onalar uchun Ochiq eshiklar kunini o'tkazadi. Barcha fakultetlar taqdimot qiladi.", date: daysAgo(1), category: 'event', important: true },
  { id: 2, title: "Ilmiy konferensiya ro'yxati ochildi", body: "Yillik talabalar ilmiy-amaliy konferensiyasiga ro'yxatdan o'tish davom etmoqda. Tezroq ro'yxatdan o'ting!", date: daysAgo(3), category: 'academic', important: false },
  { id: 3, title: "Kutubxona yangi qo'shimchalar", body: "Kutubxonamizga 500 dan ortiq yangi kitoblar kelib tushdi. Onlayn katalogda ko'rishingiz mumkin.", date: daysAgo(6), category: 'library', important: false },
  { id: 4, title: "Stipendiya to'lovlari haqida", body: "Joriy oy uchun stipendiyalar 25-sanada to'lanadi. Hisob raqamlaringizni tekshirib qo'ying.", date: daysAgo(9), category: 'finance', important: true },
  { id: 5, title: "Sport musobaqalari", body: "Universitetlararo voleybol turniri tez orada boshlanadi. Sportchilar ma'muriyatga murojaat qiling.", date: daysAgo(12), category: 'sports', important: false },
];

export const cafeteriaMenu = {
  breakfast: [
    { name: 'Qovoqli bo\'tqa',  price: 5000,  calories: 280, emoji: '🥣' },
    { name: 'Tuxum va non',     price: 4000,  calories: 320, emoji: '🍳' },
    { name: 'Choy',             price: 1500,  calories: 10,  emoji: '🍵' },
    { name: 'Kofe',             price: 3000,  calories: 30,  emoji: '☕' },
    { name: 'Yogurt',           price: 2500,  calories: 150, emoji: '🥛' },
  ],
  lunch: [
    { name: 'Manti (6 dona)',   price: 15000, calories: 580, emoji: '🥟' },
    { name: 'Lag\'mon',         price: 12000, calories: 650, emoji: '🍜' },
    { name: 'Osh (plov)',       price: 14000, calories: 720, emoji: '🍚' },
    { name: 'Shurpa',           price: 10000, calories: 380, emoji: '🍲' },
    { name: 'Salat',            price: 5000,  calories: 120, emoji: '🥗' },
    { name: 'Non',              price: 1000,  calories: 220, emoji: '🫓' },
    { name: 'Ayron',            price: 2000,  calories: 60,  emoji: '🥤' },
  ],
  dinner: [
    { name: 'Dimlama',          price: 13000, calories: 520, emoji: '🍛' },
    { name: 'Qovurma',          price: 15000, calories: 620, emoji: '🥩' },
    { name: 'Mastava',          price: 11000, calories: 450, emoji: '🫕' },
    { name: 'Kompot',           price: 2000,  calories: 80,  emoji: '🧃' },
    { name: 'Chuchvara',        price: 12000, calories: 540, emoji: '🫙' },
  ],
};

export const eventsData = [
  { id: 1, title: 'Ochiq eshiklar kuni', date: '2025-05-15', time: '09:00', place: 'Asosiy bino', type: 'official', registered: false },
  { id: 2, title: 'Talabalar KVN', date: '2025-04-20', time: '18:00', place: 'Aktoviy zal', type: 'cultural', registered: true },
  { id: 3, title: 'IT Hackathon 2025', date: '2025-05-01', time: '09:00', place: 'Texnopark', type: 'academic', registered: false },
  { id: 4, title: 'Futbol turniri', date: '2025-04-25', time: '10:00', place: 'Stadion', type: 'sports', registered: false },
  { id: 5, title: 'Ilmiy konferensiya', date: '2025-04-22', time: '10:00', place: '201-auditoriya', type: 'academic', registered: true },
];

export const libraryBooks = [
  { id: 1, title: 'Algoritmlar va Ma\'lumotlar Tuzilmasi', author: 'Thomas Cormen', available: 3, total: 5, isbn: '978-0-262-03384-8' },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', available: 0, total: 3, isbn: '978-0-13-235088-4' },
  { id: 3, title: 'Yuqori Matematika (1-qism)', author: 'Piskunov', available: 8, total: 10, isbn: '978-5-03-002059-0' },
  { id: 4, title: 'Kompyuter Tarmoqlari', author: 'Tanenbaum', available: 2, total: 4, isbn: '978-0-13-212695-3' },
  { id: 5, title: 'Ma\'lumotlar Bazasi', author: 'Date C.J.', available: 1, total: 3, isbn: '978-0-13-188365-0' },
  { id: 6, title: 'Design Patterns', author: 'Gang of Four', available: 0, total: 2, isbn: '978-0-20-163361-5' },
];

export const roomsData = [
  { id: 1, name: 'O\'quv xonasi 101', capacity: 6, floor: 1, available: true, amenities: ['Proyektor', 'Doska'] },
  { id: 2, name: 'O\'quv xonasi 102', capacity: 4, floor: 1, available: false, amenities: ['Doska'] },
  { id: 3, name: 'Kompyuter xonasi 201', capacity: 10, floor: 2, available: true, amenities: ['PC x10', 'Proyektor'] },
  { id: 4, name: 'Konferens xona', capacity: 20, floor: 3, available: true, amenities: ['Proyektor', 'Doska', 'Video'] },
  { id: 5, name: 'Tinch o\'quv xonasi', capacity: 8, floor: 2, available: false, amenities: ['Wi-Fi'] },
];

export const sportsData = [
  { id: 1, name: 'Futbol', schedule: 'Du, Chi, Ju — 17:00-19:00', coach: 'Mansur Ergashev', members: 24, maxMembers: 30, enrolled: false },
  { id: 2, name: 'Voleybol', schedule: 'Se, Pa — 16:00-18:00', coach: 'Dilnoza Abdullayeva', members: 18, maxMembers: 24, enrolled: true },
  { id: 3, name: 'Basketbol', schedule: 'Du, Pa — 18:00-20:00', coach: 'Javlon Tursunov', members: 20, maxMembers: 25, enrolled: false },
  { id: 4, name: 'Suzish', schedule: 'Har kuni — 07:00-09:00', coach: 'Kamola Rahimova', members: 15, maxMembers: 20, enrolled: false },
  { id: 5, name: 'Karate', schedule: 'Se, Chi, Ju — 18:00-20:00', coach: 'Sardor Xolmatov', members: 22, maxMembers: 30, enrolled: false },
  { id: 6, name: 'Shaxmat', schedule: 'Ju — 15:00-17:00', coach: 'Baxtiyor Qosimov', members: 12, maxMembers: 20, enrolled: false },
];

export const rankingData = [
  { rank: 1, name: 'Zulfiya Normatova', gpa: 4.0, faculty: 'Kompyuter Fanlari', year: 3 },
  { rank: 2, name: 'Jasur Toshpulatov', gpa: 3.98, faculty: 'Kompyuter Fanlari', year: 2 },
  { rank: 3, name: 'Malika Yusupova', gpa: 3.95, faculty: 'Axborot Tizimlari', year: 3 },
  { rank: 4, name: 'Bobur Abdullayev', gpa: 3.92, faculty: 'Kompyuter Fanlari', year: 4 },
  { rank: 5, name: 'Kamola Mirzayeva', gpa: 3.90, faculty: 'Axborot Tizimlari', year: 2 },
  { rank: 6, name: 'Alisher Karimov', gpa: 3.75, faculty: 'Kompyuter Fanlari', year: 3, isCurrentUser: true },
  { rank: 7, name: 'Shaxlo Rustamova', gpa: 3.72, faculty: 'Elektron Tijorat', year: 3 },
  { rank: 8, name: 'Firdavs Qodirov', gpa: 3.68, faculty: 'Kompyuter Fanlari', year: 2 },
  { rank: 9, name: 'Nargiza Ismoilova', gpa: 3.65, faculty: 'Axborot Tizimlari', year: 4 },
  { rank: 10, name: 'Ulugbek Hamidov', gpa: 3.60, faculty: 'Elektron Tijorat', year: 3 },
];

export const documentsData = [
  { id: 1, type: 'O\'qish ma\'lumotnomasi', status: 'approved', requestDate: '2025-04-01', readyDate: '2025-04-05' },
  { id: 2, type: 'Yotoqxona ma\'lumotnomasi', status: 'pending', requestDate: '2025-04-10', readyDate: null },
];

export const councilData = {
  news: [
    { id: 1, title: 'Yotoqxona ta\'mirlash loyihasi', body: 'Talabalar kengashi yotoqxonani ta\'mirlash uchun ariza topshirdi.', date: '2025-04-09' },
    { id: 2, title: 'Yangi sport inventarlari', body: 'Talabalar kengashi sport inventarlari yangilash uchun rektor tomonidan byudjet oldi.', date: '2025-04-05' },
  ],
  initiatives: [
    { id: 1, title: 'Kafe ish vaqtini uzaytirish (23:00 gacha)', votes: 145, totalVoters: 200, voted: false },
    { id: 2, title: 'Kutubxonaga yangi kompyuterlar', votes: 178, totalVoters: 200, voted: true },
    { id: 3, title: 'Yotoqxona Wi-Fi tezligini oshirish', votes: 190, totalVoters: 200, voted: false },
  ],
};

export const lostFoundData = [
  { id: 1, type: 'lost', item: 'Qora rangli sumka', location: '2-qavat bufet', date: '2025-04-11', contact: '90-123-45-67', found: false },
  { id: 2, type: 'found', item: 'Kalitlar to\'plami (3 ta)', location: 'Asosiy kirish', date: '2025-04-10', contact: 'Qorovulxona', found: false },
  { id: 3, type: 'lost', item: 'MacBook Pro zaryadlovchi', location: 'Lab-1', date: '2025-04-09', contact: '93-456-78-90', found: true },
  { id: 4, type: 'found', item: 'Student ID karta (Jasur T.)', location: 'Oshxona', date: '2025-04-08', contact: 'Dekanat', found: false },
];

export const chatMessages = {
  cs_3rd_year: [
    { id: 1, sender: 'Zulfiya', text: 'Ertaga fizika imtihoni uchun qaysi boblarni o\'qish kerak?', time: '18:45', isMine: false },
    { id: 2, sender: 'Jasur', text: '5, 6, 7-boblar asosan. Laboratoriya hisobotlarini ham tekshirib qo\'ying', time: '18:47', isMine: false },
    { id: 3, sender: 'Men', text: 'Rahmat! Konspektni kim ulashadi?', time: '18:50', isMine: true },
    { id: 4, sender: 'Malika', text: 'Mana shu yerga qo\'yaman hozir', time: '18:51', isMine: false },
  ],
  algorithms: [
    { id: 1, sender: 'Dos. Rahimov', text: 'Kurs ishi topshiriq 14-aprelga qadar', time: '09:00', isMine: false },
    { id: 2, sender: 'Bobur', text: 'Ustozim, 3-variant uchun ham shu muddat?', time: '09:15', isMine: false },
    { id: 3, sender: 'Dos. Rahimov', text: 'Ha, barchaga bir xil muddat', time: '09:20', isMine: false },
  ],
};
