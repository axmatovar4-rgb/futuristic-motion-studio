// Faqat akademiya tomonidan tasdiqlangan ma'lumotlar. Noma'lum qiymatlar `null` — saytda "To'ldiriladi" belgisi chiqadi.
export const academy = {
  name: "CodeLab Academy",
  format: "Offline ta'lim",
  days: "Dushanba – Shanba (yakshanba dam olish kuni)",
  hours: "08:00 – 17:00",
  lunch: "12:00 – 13:30",
  lunchNote: "Tushlikni o'zingiz bilan olib kelishingiz yoki yaqin atrofdagi kafedan xarid qilishingiz mumkin.",
  philosophy:
    "O'quvchini shunchaki tayyor bilim bilan ta'minlash emas, balki uni mustaqil fikrlaydigan va o'z loyihalarini yarata oladigan inson qilib rivojlantirish.",
  address: null as string | null,
  phone: null as string | null,
  email: null as string | null,
};

export const nav = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/about", label: "Haqida" },
  { to: "/mission", label: "Maqsad" },
  { to: "/directions", label: "Yo'nalishlar" },
  { to: "/process", label: "Jarayon" },
  { to: "/why", label: "Nega CodeLab" },
  { to: "/projects", label: "Loyihalar" },
  { to: "/contact", label: "Aloqa" },
] as const;
