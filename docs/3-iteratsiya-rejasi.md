# Iteratsiya Rejasi — Campus Student App (5 Hafta)

**Muddat:** 14-aprel — 15-may 2025
**Metodologiya:** DSDM (Dynamic Systems Development Method)
**Ko'rsatmalar:** Har hafta juma kuni soat 15:00

---

## 1-Hafta: Maqsad va Asoslar

**Maqsad:** Loyihaning asoslarini qurish, MoSCoW tayyor bo'lishi

### Vazifalar:

| Vazifa | Mas'ul | Status |
|--------|--------|--------|
| 1-sahifalik Biznes-Keys yozish | B Talaba (Vizioner) | ✅ Bajarildi |
| Barcha 35 ta funksiyaga MoSCoW qo'llash | Butun jamoa | ✅ Bajarildi |
| Har bir qarorni yozma asoslash | Butun jamoa | ✅ Bajarildi |
| 2-4-haftalar uchun iteratsiya rejasi tuzish | A Talaba (Lider) | ✅ Bajarildi |
| React loyihasini sozlash | D Talaba (Texnik) | ✅ Bajarildi |
| GitHub repo ochish | D Talaba | ✅ Bajarildi |

### Ko'rsatma natijasi (Juma, 1-hafta):
> O'qituvchi: "Nega elektron baholash kitobi Must da? Faqat API integratsiyasi 3 hafta vaqt oladi. Qayta ko'rib chiqing."

**Jamoaning javobi:** Elektron baholash kitobi (professor tomonidan to'ldiriladi) Won't ga ko'chirildi. Baholarni Ko'rish (Grades — talaba faqat o'qiydi) Must da qoldi. Bu ikki funksiya farqli ekan.

---

## 2-Hafta: 1-Iteratsiya — Must Funksiyalar

**Maqsad:** 10 ta Must funksiyaning kliklanadigan prototipi

### Sprint Backlogi:

| # | Funksiya | Mas'ul | Status |
|---|----------|--------|--------|
| 1 | Login sahifasi (email + parol) | E Talaba | ✅ |
| 2 | Dars jadvali sahifasi | E Talaba | ✅ |
| 3 | Jadval bildirishnomalari | E Talaba | ✅ |
| 4 | Baholar sahifasi | F Talaba | ✅ |
| 5 | Akademik qarzdorlik alert | F Talaba | ✅ |
| 6 | O'qituvchilar katalogi | F Talaba | ✅ |
| 7 | Hujjat so'rash sahifasi | E Talaba | ✅ |
| 8 | Hujjat holati kuzatish | E Talaba | ✅ |
| 9 | Ko'p tilli qo'llab-quvvatlash | D Talaba | ✅ |
| 10 | Talaba profili | F Talaba | ✅ |
| - | Sidebar navigatsiya | D Talaba | ✅ |
| - | Dark mode | D Talaba | ✅ |

### Stand-up eslatmalar:
- **Du:** Loyiha tuzilmasini tasdiqlash
- **Se:** Login + Schedule tayyor bo'lishi
- **Chi:** Grades + Teachers tayyor
- **Pa:** Hujjatlar + Profil tayyor
- **Ju:** Ko'rsatma tayyorgarlik

### Ko'rsatma natijasi (Juma, 2-hafta):
> O'qituvchi: "Jadval ko'rsatilyapti, lekin kunlar bo'yicha filter yo'q — bu noqulay. Keyingi iteratsiyaga qo'shing."

**Jamoaning javobi:** Kun filtri Should ga qo'shildi. Haftalik ko'rinish ham qo'shish rejalashtirildi.

---

## 3-Hafta: 2-Iteratsiya — Should Funksiyalar + Inqiroz

**Maqsad:** Should funksiyalarni qurish + o'zgaruvchan talabga munosabat

### Sprint Backlogi:

| # | Funksiya | Mas'ul | Status |
|---|----------|--------|--------|
| 11 | Yangiliklar lentasi | F Talaba | ✅ |
| 12 | Kampus xaritasi (interaktiv) | D Talaba | ✅ |
| 13 | Oshxona — menyu | E Talaba | ✅ |
| 14 | Auditoriya bron qilish | F Talaba | ✅ |
| 15 | Kutubxona + kitob bron | E Talaba | ✅ |
| 16 | Tadbirlar taqvimi | F Talaba | ✅ |
| 17 | Tadbirlarga yozilish | F Talaba | ✅ |
| 18 | Sport seksiyalari | E Talaba | ✅ |
| 19 | Sport seksiyalariga yozilish | E Talaba | ✅ |
| 20 | O'qituvchi bilan uchrashuv belgilash | F Talaba | ✅ |
| - | Kun filtri (2-hafta talabi) | D Talaba | ✅ |
| - | Haftalik jadval ko'rinishi | D Talaba | ✅ |

### ⚠️ HAFTA O'RTASIDA INQIROZ (Chorshanba):

**O'qituvchi xabari:** *"Rektor prototipni ko'rdi va talabalar akademik reytingini qo'shishni xohlayapti — bu Ochiq eshiklar kuni uchun muhim. Joylashtiring."*

**Jamoa qaror sessiyasi (Chorshanba kuni):**

1. **Muammo:** Reyting Could da edi. 2 kun vaqt qolgan.
2. **Tahlil:** Reyting texnik jihatdan murakkab emas — statik ma'lumot.
3. **Qaror:** Jadval bildirishnomalari (Should #3) vaqtincha Could ga surish, o'rniga Reyting qo'shish.
4. **Hujjatlashtirish:** Ushbu qaror shu hujjatda qayd etildi.

> **Asoslash:** Rektor — asosiy homiy. Uning so'rovi loyiha muvaffaqiyatiga ta'sir qiladi. Bundan tashqari, Reyting jadval bildirishnomalaridan ko'ra statik va tez qilinadi (4 soat ish).

**Yangi Sprint Backlogi (inqirozdan keyin):**
- ➕ Talabalar akademik reytingi (Could → Must)
- ➖ Avtomatik jadval bildirishnomalari (Should → Could)
- ✅ Bildirishnoma paneli (manual) saqlanadi

---

## 4-Hafta: 3-Iteratsiya — Sayqallash + Could

**Maqsad:** UX yaxshilash, Could funksiyalarini qo'shish, demo tayyorlash

### Sprint Backlogi:

| # | Funksiya | Mas'ul | Status |
|---|----------|--------|--------|
| 21 | Guruh chatlari | E Talaba | ✅ |
| 22 | Anonim psixologik yordam chati | E Talaba | ✅ |
| 23 | Kengash yangiliklari | F Talaba | ✅ |
| 24 | Ovoz berish | F Talaba | ✅ |
| 25 | Yo'qolgan narsalar | F Talaba | ✅ |
| 26 | Oshxona oldindan buyurtma | E Talaba | ✅ |
| 27 | Portfolio / yutuqlar (profil kengayishi) | E Talaba | ✅ |
| - | UX yaxshilash (loading, error states) | D Talaba | ✅ |
| - | Responsive dizayn | D Talaba | ✅ |
| - | Bug fix sessiyasi | Jamoa | ✅ |
| - | Demo script tayyorlash | A Talaba | ✅ |

**4-haftada yangi Must funksiyalar QO'SHILMADI** — faqat sifat.

---

## 5-Hafta: Yakuniy Ko'rsatma va Himoya

**Sana:** 15-may 2025, soat 10:00 — Ochiq eshiklar kuni

### Demo Tartibi (15 daqiqa):

1. **Kirish (2 daqiqa):** C Talaba — loyiha maqsadi
2. **Login (1 daqiqa):** E Talaba — tizimga kirish
3. **Must funksiyalar (5 daqiqa):** F Talaba — jadval, baholar, hujjatlar
4. **Should/Could (4 daqiqa):** D Talaba — xarita, oshxona, chat, reyting
5. **DSDM jarayoni (3 daqiqa):** A Talaba — qanday moslashdik

### Savol-Javob Tayyorgarlik:

| Kutilgan savol | Tayyor javob |
|----------------|-------------|
| "API integratsiyasi bormi?" | "Prototip bosqichi — mock data. 2-versiyada real API" |
| "Yotoqxona to'lov?" | "Won't — bank API integratsiyasi alohida loyiha" |
| "Android/iOS?" | "Veb prototip. React Native — keyingi bosqich" |
| "Necha talaba foydalanadi?" | "Pilot: 100 talaba, keyin to'liq rollout" |

---

## Haftalik Jadval Qisqacha

| Hafta | Maqsad | Taslim |
|-------|--------|--------|
| 1 | Biznes-Keys + MoSCoW | Hujjat + Ko'rsatma |
| 2 | Must (10 ta) | Kliklanadigan prototip |
| 3 | Should + Inqiroz boshqaruvi | Boyitilgan prototip |
| 4 | Could + Sayqallash | Production-ready demo |
| 5 | Demo + Retrospektiv | Yakuniy taqdimot |
