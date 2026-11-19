import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { academy } from "@/lib/academy";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Akademiya haqida — CodeLab Academy" },
      { name: "description", content: "CodeLab Academy qanday ishlaydi: offline ta'lim, moslashuvchan muddat va ish tartibi." },
      { property: "og:title", content: "Akademiya haqida — CodeLab Academy" },
      { property: "og:description", content: "CodeLab Academy qanday ishlaydi: offline ta'lim, moslashuvchan muddat va ish tartibi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const rows = [
    ["Ta'lim shakli", "Offline — akademiyaning o'zida"],
    ["O'qish muddati", "Oldindan qat'iy belgilanmaydi, o'zlashtirish tezligi va bilim darajasiga qarab"],
    ["Dars davomiyligi", "O'quvchi mavzuni tushunib olgunicha"],
    ["Ish kunlari", academy.days],
    ["Kelish vaqti", academy.hours],
    ["Tushlik", `${academy.lunch} — ${academy.lunchNote}`],
  ];
  return (
    <>
      <PageHero tag="AKADEMIYA HAQIDA" title={<>Bolalar uchun <span className="text-gradient">texnologik</span> akademiya</>}>
        CodeLab Academy — bolalarga dasturlash, sun'iy intellekt va zamonaviy raqamli texnologiyalarni o'rgatishga yo'naltirilgan offline ta'lim akademiyasi.
      </PageHero>
      <section className="mx-auto max-w-4xl px-5">
        <div className="glass reveal divide-y divide-border rounded-3xl">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-2 p-6 md:grid-cols-3">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">{k}</p>
              <p className="md:col-span-2">{v}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
