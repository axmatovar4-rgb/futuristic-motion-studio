import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Placeholder } from "@/components/site/PageHero";
import { Code2, Bot, Cpu } from "lucide-react";

export const Route = createFileRoute("/directions")({
  head: () => ({
    meta: [
      { title: "Ta'lim yo'nalishlari — CodeLab Academy" },
      { name: "description", content: "Dasturlash, sun'iy intellekt va raqamli texnologiyalar bo'yicha yo'nalishlar." },
      { property: "og:title", content: "Ta'lim yo'nalishlari — CodeLab Academy" },
      { property: "og:description", content: "Dasturlash, sun'iy intellekt va raqamli texnologiyalar bo'yicha yo'nalishlar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const dirs = [
    { icon: Code2, t: "Dasturlash", d: "Kod yozish asoslaridan haqiqiy dasturlargacha." },
    { icon: Bot, t: "Sun'iy intellekt", d: "AI qanday ishlashini tushunish va undan foydalanish." },
    { icon: Cpu, t: "Raqamli texnologiyalar", d: "Zamonaviy texnologik vositalar bilan ishlash." },
  ];
  return (
    <>
      <PageHero tag="YO'NALISHLAR" title={<>Uch asosiy <span className="text-gradient">yo'nalish</span></>}>
        Har bir yo'nalishning aniq kurslari, yosh toifalari va dasturi akademiya tomonidan qo'shiladi.
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
        {dirs.map((v, i) => (
          <div key={v.t} className="glass glow-card reveal rounded-3xl p-8">
            <div className="flex items-center justify-between"><v.icon className="text-accent" size={32} /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
            <h3 className="mt-6 font-display text-2xl">{v.t}</h3>
            <p className="mt-3 text-muted-foreground">{v.d}</p>
            <div className="mt-6 flex flex-wrap gap-2"><Placeholder label="Kurslar ro'yxati" /><Placeholder label="Yosh toifasi" /></div>
          </div>
        ))}
      </section>
    </>
  );
}
