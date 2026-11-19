import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { academy } from "@/lib/academy";

export const Route = createFileRoute("/why")({
  head: () => ({
    meta: [
      { title: "Nega CodeLab — CodeLab Academy" },
      { name: "description", content: "CodeLab Academyni tanlash sabablari: moslashuvchan muddat, offline ta'lim va loyihaga yo'naltirilganlik." },
      { property: "og:title", content: "Nega CodeLab — CodeLab Academy" },
      { property: "og:description", content: "CodeLab Academyni tanlash sabablari: moslashuvchan muddat, offline ta'lim va loyihaga yo'naltirilganlik." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const items = [
    ["Muddat bilimga moslashadi", "Kurs tugashi sanaga emas, o'zlashtirishga bog'liq."],
    ["Tushunmaguncha davom etamiz", "Hech bir mavzu chala qolmaydi."],
    ["Offline, jonli muhit", "Ustoz yonida, real sharoitda o'rganish."],
    ["Haftada 6 kun", academy.days],
    ["Erkin kelish vaqti", `${academy.hours} oralig'ida`],
    ["Raqamli nazorat", "Davomat va rivojlanish ota-ona kabinetida ko'rinadi."],
  ];
  return (
    <>
      <PageHero tag="NEGA CODELAB" title={<>Oddiy o'quv markazi <span className="text-gradient">emas</span></>} />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([t, d], i) => (
          <div key={t} className="glass glow-card reveal rounded-2xl p-7">
            <span className="font-mono text-xs text-secondary">0{i + 1}</span>
            <h3 className="mt-3 font-display text-lg">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
