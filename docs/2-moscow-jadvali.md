# MoSCoW Jadvali — Campus Student App

**Tayyorlagan:** Guruh A
**Sana:** 1-hafta, 2025-yil aprel
**Qatnashchilar:** A, B, C, D, E, F talabalar

---

## Ustuvorlik Mezonlari

| Daraja | Tavsif |
|--------|--------|
| **Must** | Ochiq eshiklar kuniga ZARUR — bu bo'lmasa, prototip maqsadsiz |
| **Should** | Muhim, lekin Must bilan muddat saqlanadi |
| **Could** | Vaqt bo'lsa qo'shamiz |
| **Won't** | Bu versiyada emas |

---

## 📌 MUST — Kerak (10 ta)

| # | Funksiya | Asoslash |
|---|----------|----------|
| 1 | Universitet email orqali ro'yxatdan o'tish | Xavfsizlik: faqat talabalar kirishi kerak. Boshqa hech narsa ishlamaydi |
| 2 | Dars jadvali | Asosiy foyda: talaba kunini tashkil qiladi. Demo uchun #1 misol |
| 3 | Jadval o'zgarishlari haqida bildirishnomalar | Jadval bor, lekin o'zgarishlar xabarsiz qolsa — jadval befoyda |
| 4 | Baholar va akademik natijalar | Talabalarga eng muhim ma'lumot. Rektor ham ko'rishni istaydi |
| 5 | Akademik qarzdorlik push-bildirishnomalari | Moliyaviy-akademik ahamiyat. Dekanat ham talab qiladi |
| 6 | O'qituvchilar katalogi va kontaktlar | Demo davomida abituriyentlar o'qituvchilarni ko'rishi kerak |
| 7 | Rasmiy hujjatlar so'rovi | Tez-tez ishlatiladigan xizmat. Dekanat vaqtini tejaydi |
| 8 | Hujjat so'rovi holatini kuzatish | So'rov yuborildi — holati yo'q bo'lsa, talaba qayda boradi? |
| 9 | Ko'p tilli qo'llab-quvvatlash (UZ/RU/EN) | Ochiq eshiklar kuni: xorijiy abituriyentlar ham bo'ladi |
| 10 | Talaba profili | Autentifikatsiya bazasi. Boshqa xizmatlar uchun asos |

> **O'qituvchi savoliga javob:** "Nega elektron baholash kitobi Must da emas?"
> Elektron baholash kitobi (grade book) professor tomonidan to'ldiriladi — bu alohida rol va API integratsiyasi talab qiladi. 3 hafta vaqt oladi. Biz talabalar uchun **natijalarni ko'rish** funksiyasini (Grades) Must ga qo'yganmiz — bu oddiy ma'lumot ko'rsatish, API integratsiyasiz ishlaydi.

---

## 🟡 SHOULD — Kerak (10 ta)

| # | Funksiya | Asoslash |
|---|----------|---------|
| 11 | Universitet yangiliklari lentasi | Muhim axborot kanali, lekin muddat saqlanadi oldinroq Must tugatilsa |
| 12 | Navigatsiyali kampus xaritasi | Demo uchun zo'r, lekin statik variant ham ishlaydi |
| 13 | Oshxona — bugungi menyu | Kunlik foydalanish: yuqori talabchanlik |
| 14 | O'z-o'zini tayyorlash uchun auditoriya bron qilish | Talabalar so'ragan xizmat |
| 15 | Kutubxona — kitob qidirish va bron qilish | Kutubxona raqamlashtirishning mantiqiy qadami |
| 16 | Talabalar tadbirlari taqvimi | Ochiq eshiklar kuni muhim tadbir sifatida ko'rinadi |
| 17 | Tadbirlarga ro'yxatdan o'tish | Takvim bor, lekin yozilish yo'q — yarim yechim |
| 18 | Sport seksiyalari jadvali | Ko'pgina talabalar sport seksiyalarida |
| 19 | Sport seksiyalariga yozilish | Jadval bor, lekin yozilish yo'q — yarimi |
| 20 | O'qituvchi bilan maslahat uchun yozilish | O'qituvchilar katalogi bor — mantiqiy davomi |

---

## 🟢 COULD — Mumkin (10 ta)

| # | Funksiya | Asoslash |
|---|----------|---------|
| 21 | Guruh bo'yicha suhbatlar | Foydali, lekin 2-versiyaga |
| 22 | Talablar kengashi yangiliklari | Muhim, lekin 4-haftada vaqt qolsa |
| 23 | Talablar kengashi tashabbuslarini ovoz berish | Demokratik, lekin prioritet emas |
| 24 | Yo'qolgan va topilgan narsalar | Qulay xizmat, lekin kritik emas |
| 25 | Oshxona — taom oldindan buyurtma qilish | Menyu bor — kengaytirish mumkin |
| 26 | Qorong'u mavzu (Dark mode) | UX yaxshilik, texnik oson |
| 27 | Talabaning akademik reytingi | Rektor qo'shishni so'ragan (3-hafta inqirozi) |
| 28 | Talaba profili — Portfolio / yutuqlar | Profilni kengaytirish |
| 29 | E'lonlar taxtasi (darsliklar sotish/sotib olish) | Social feature |
| 30 | Guruh do'stlarini topish | Ijtimoiy, ammo 2-versiyaga |

---

## ❌ WON'T — Bu versiyada emas (5 ta)

| # | Funksiya | Sabab |
|---|----------|-------|
| 31 | Umumiy campus chat | Moderatsiya kerak, xavfsizlik muammosi — keyinchalik |
| 32 | Anonim psixologik yordam chati | Real psixolog integratsiyasi kerak — 1 haftada bo'lmaydi |
| 33 | Ilova orqali yotoqxona to'lovini amalga oshirish | To'lov tizimi integratsiyasi (bank API) — 6+ hafta |
| 34 | Elektron baholash kitobi | Professor roli, alohida panel, API — 3 hafta alohida |
| 35 | Telegram-bot integratsiyasi | Telegram API, webhook — 2 hafta yoki ko'p |

---

## Xulosa

| Daraja | Soni | Foiz |
|--------|------|------|
| Must | 10 | 29% |
| Should | 10 | 29% |
| Could | 10 | 29% |
| Won't | 5 | 14% |
| **Jami** | **35** | **100%** |

**Delivery strategiyasi:**
- Hafta 2: Must (10 ta) → Prototip
- Hafta 3: Should (10 ta) → Boyitilgan versiya
- Hafta 4: Could (10 ta, vaqt bo'lsa) → Final
