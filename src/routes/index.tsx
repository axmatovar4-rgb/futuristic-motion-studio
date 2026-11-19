import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Hologram } from "@/components/site/Hologram";
import { FlowDemo } from "@/components/site/FlowDemo";
import { academy } from "@/lib/academy";
import { Clock, MapPin, Coffee, Infinity as Inf } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CodeLab Academy — Kelajak texnologiyalari akademiyasi" },
      { name: "description", content: "Bolalarga dasturlash, sun'iy intellekt va raqamli texnologiyalarni offline o'rgatuvchi akademiya." },
      { property: "og:title", content: "CodeLab Academy — Kelajak texnologiyalari akademiyasi" },
      { property: "og:description", content: "Bolalarga dasturlash, sun'iy intellekt va raqamli texnologiyalarni offline o'rgatuvchi akademiya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const facts = [
    { icon: MapPin, k: "Format", v: academy.format },
    { icon: Inf, k: "Muddat", v: "O'zlashtirish tezligiga qarab" },
    { icon: Clock, k: "Ish vaqti", v: academy.hours },
    { icon: Coffee, k: "Tushlik", v: academy.lunch },
  ];
  return (
    <>
      <section className="relative overflow-hidden px-5 pt-32">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="reveal font-mono text-xs tracking-[0.4em] text-accent">// OFFLINE AKADEMIYA · BOLALAR UCHUN</p>
            <h1 className="reveal mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
              Kelajakni <span className="text-gradient">kod</span> bilan yarat
            </h1>
            <p className="reveal mt-6 max-w-xl text-lg text-muted-foreground">
              Dasturlash, sun'iy intellekt va zamonaviy raqamli texnologiyalar. Dars o'quvchi mavzuni tushunib olgunicha davom etadi.
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-4">
              <Link to="/directions" className="btn-neon">Yo'nalishlar →</Link>
              <Link to="/contact" className="btn-ghost">Bog'lanish</Link>
            </div>
          </div>
          <div className="reveal relative">
            <div className="orb inset-10" />
            <Hologram />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.k} className="glass glow-card reveal rounded-2xl p-6">
            <f.icon className="text-accent" />
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">{f.k}</p>
            <p className="mt-1 font-display text-lg">{f.v}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-5">
        <p className="reveal font-mono text-xs tracking-[0.4em] text-accent">// PLATFORMA QANDAY ISHLAYDI</p>
        <h2 className="reveal mt-4 font-display text-3xl md:text-5xl">Ro'yxatdan o'tishdan <span className="text-gradient">natijagacha</span></h2>
        <div className="mt-10"><FlowDemo /></div>
      </section>

      <section className="mx-auto mt-32 max-w-4xl px-5 text-center">
        <p className="reveal font-display text-2xl leading-relaxed md:text-3xl">“{academy.philosophy}”</p>
        <Link to="/mission" className="btn-ghost reveal mt-10">Bizning maqsad</Link>
      </section>
    </>
  );
}
