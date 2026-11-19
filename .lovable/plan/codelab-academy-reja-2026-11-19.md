# CodeLab Academy — reja

Loyiha katta (44 sahifa, 4 rol, haqiqiy login va ma'lumotlar bazasi). Topshiriqda aytilganidek, ish bosqichma-bosqich bajariladi. Har bosqichdan keyin natijani ko'rsataman.

## Dizayn: CYBER FUTURE
- Juda to'q navy/qora fon, neon binafsha, elektrik pushti, yorqin ko'k aksentlar
- Shaffof (glass) kartalar, yumshoq neon nur, harakatlanuvchi gradientlar
- Shriftlar: Orbitron (sarlavhalar), Space Grotesk (matn), JetBrains Mono (raqamlar)
- Kinematik yuklanish ekrani, sichqonchaga javob beruvchi 3D gologramma shakl, scroll paytida paydo bo'lish, sahifalar orasida silliq o'tish

## Bosqich 1 — Ommaviy sayt (8 sahifa)
Bosh sahifa, Akademiya haqida, Maqsadimiz, Yo'nalishlar, Ta'lim jarayoni, Nega CodeLab, Loyihalar, Aloqa.
- Faqat fayldagi haqiqiy ma'lumotlar ishlatiladi: offline ta'lim, muddat o'zlashtirishga qarab, yakshanbadan tashqari, 08:00–17:00, tushlik 12:00–13:30, falsafa
- Noma'lum ma'lumotlar (manzil, telefon, yo'nalishlar ro'yxati, loyihalar) aniq belgilangan placeholder bo'ladi
- Bosh sahifada platforma qanday ishlashini animatsiyali demo bilan ko'rsatish: ro'yxatdan o'tish, kabinet ochilishi, dashboard va rivojlanish grafigi

## Bosqich 2 — Login va rollar
- Lovable Cloud yoqiladi: haqiqiy ro'yxatdan o'tish, kirish, parolni tiklash, profilni sozlash
- Rollar: Admin, Ustoz, O'quvchi, Ota-ona. Rollar alohida xavfsiz jadvalda saqlanadi
- Har bir rol faqat o'z sahifalarini ko'radi
- Birinchi ro'yxatdan o'tgan foydalanuvchi Admin bo'ladi, qolgan rollarni Admin beradi

## Bosqich 3 — Admin paneli (14 sahifa)
O'quvchilar (qo'shish, tahrirlash, profil), ustozlar, darslar, materiallar (fayl yuklash), davomat, rivojlanish, shartnomalar (yaratish, PDF yuklab olish, holati), to'lovlar, hisobotlar, bildirishnomalar, sozlamalar. Statistika va grafiklar bazadagi haqiqiy ma'lumotlardan olinadi.

## Bosqich 4 — Ustoz, O'quvchi va Ota-ona kabinetlari (18 sahifa)
Bosqich 3 dagi ma'lumotlardan foydalanadi: o'z o'quvchilari va farzandlari, darslar, davomat, rivojlanish, loyihalar, shartnomalar, xabarlar.

## Texnik tafsilotlar
- Loyiha TanStack Start (React + TypeScript + Tailwind) asosida qurilgan. Next.js bu yerda ishlatilmaydi, lekin imkoniyatlari bir xil
- Animatsiyalar uchun Motion, 3D gologramma uchun React Three Fiber
- Asosiy jadvallar: profiles, user_roles, students, teachers, parents, lessons, materials, attendance, progress, projects, contracts, payments, notifications. Har birida RLS himoyasi va rollarga qarab ruxsatlar
- Formalar zod orqali tekshiriladi, xatolar o'zbek tilida chiqadi
- Hozirgi vaqtinchalik "NEXUS" sahifasi o'rniga yangi sayt quriladi
