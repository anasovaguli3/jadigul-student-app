<div align="center">

# 🎓 Jadigul Student App

**Talabalar uchun universal kampus ilovasi**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-9-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com)
[![Vite](https://img.shields.io/badge/Vite-4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=flat-square)](https://web.dev/progressive-web-apps/)

🌐 **Demo:** [playful-brioche-55b456.netlify.app](https://playful-brioche-55b456.netlify.app)

</div>

---

## 📱 Loyiha haqida

**Jadigul Student App** — universitetdagi talabalar hayotini osonlashtiruvchi mobil-first veb-ilova.  
Barcha kerakli ma'lumotlar bir joyda: dars jadvali, reyting, yangiliklar, xona bron qilish va yana ko'p narsalar.

---

## ✨ Asosiy imkoniyatlar

| Bo'lim | Tavsif |
|--------|--------|
| 📊 **Dashboard** | Shaxsiy statistika va tezkor kirish |
| 📅 **Jadval** | Haftalik dars jadvali |
| 🏆 **Reyting** | GPA bo'yicha talabalar reytingi (Firestore) |
| 📰 **Yangiliklar** | Universitet yangiliklari |
| 🗺️ **Xarita** | Kampus SVG xaritasi (parking, futbol, kirish) |
| 🚪 **Xona bron** | Real-time xona bron qilish (double-booking himoyasi) |
| 💬 **Chat** | Guruh chatlari + Anonim AI maslahatchi (Groq) |
| 📄 **Hujjatlar** | Raqamli hujjatlar |
| 🍽️ **Oshxona** | Haftalik menyu |
| 📚 **Kutubxona** | Kitob katalogi |
| 🛡️ **Admin panel** | To'liq boshqaruv paneli (dark mode) |

---

## 🛠️ Texnologiyalar

- **Frontend**: React 18 + Vite 4
- **Styling**: Custom CSS (golden `#c4973a` tema, dark mode)
- **Database**: Firebase 9 (Auth + Firestore real-time)
- **AI Chat**: Groq API (`llama-3.1-8b-instant`) — bepul, CORS friendly
- **PWA**: `vite-plugin-pwa` (offline support, installable)
- **Routing**: React Router DOM v7

---

## 🚀 Ishga tushirish

```bash
# 1. Klonlash
git clone https://github.com/anasovaguli3/jadigul-student-app.git
cd jadigul-student-app

# 2. Paketlarni o'rnatish
npm install

# 3. Muhit o'zgaruvchilarini sozlash
cp .env.example .env.local
# .env.local faylini oching va kalitlarni kiriting

# 4. Dev serverni ishga tushirish
npm run dev

# 5. Build qilish
npm run build
```

---

## 🔑 Muhit o'zgaruvchilari

`.env.local` fayl yarating (`.env.example` asosida):

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
```

> 🆓 Groq API kalitini [console.groq.com](https://console.groq.com) dan **bepul** oling (14,400 req/kun)

---

## 🗂️ Loyiha tuzilmasi

```
src/
├── admin/          # Admin panel komponentlari (6 bo'lim)
├── components/     # Umumiy komponentlar (Topbar, BottomNav, Sidebar)
├── context/        # AppContext — global state (darkMode, user, i18n)
├── data/           # Mock ma'lumotlar (jadval, oshxona, kutubxona...)
├── lib/            # Firebase konfiguratsiya
├── pages/          # 15+ sahifa
└── index.css       # Global uslublar (golden tema)
```

---

## 🌐 Deploy

Loyiha [Netlify](https://netlify.com) da joylashtirilgan:  
🔗 **[playful-brioche-55b456.netlify.app](https://playful-brioche-55b456.netlify.app)**

---

## 👤 Muallif

**Jadigul** — Campus Student App loyihasi  
GitHub: [@anasovaguli3](https://github.com/anasovaguli3)

---

<div align="center">
Made with ❤️ for students · 2026
</div>
