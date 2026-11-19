import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { academy } from "@/lib/academy";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Ta'lim jarayoni — CodeLab Academy" },
      { name: "description", content: "CodeLab Academyda o'qish qanday kechadi: kelish, o'rganish, tushunish va loyiha." },
      { property: "og:title", content: "Ta'lim jarayoni — CodeLab Academy" },
      { property: "og:description", content: "CodeLab Academyda o'qish qanday kechadi: kelish, o'rganish, tushunish va loyiha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const steps = [
    ["Kelish", `O'quvchi ${academy.hours} oralig'ida o'ziga qulay vaqtda keladi.`],
    ["Mavzuni o'rganish", "Ustoz bilan offline, jonli tarzda ishlanadi."],
    ["Tushunguncha davom etish", "Dars vaqt bilan emas, tushunish bilan tugaydi."],
    ["Amaliyot va loyiha", "O'rganilgan bilim o'z loyihasida qo'llanadi."],
    ["Rivojlanishni kuzatish", "Natijalar o'quvchi va ota-ona kabinetida ko'rinadi."],
  ];
  return (
    <>
      <PageHero tag="TA'LIM JARAYONI" title={<>O'z <span className="text-gradient">tezligingda</span> o'rgan</>}>
        O'qish muddati oldindan belgilanmaydi — har bir o'quvchi o'z sur'atida rivojlanadi.
      </PageHero>
      <section className="relative mx-auto max-w-3xl px-5">
        <div className="absolute bottom-0 left-9 top-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:left-1/2" />
        {steps.map(([t, d], i) => (
          <div key={t} className={`reveal relative mb-10 flex gap-6 md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-10" : "md:pr-10 md:flex-row-reverse md:text-right"}`}>
            <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-mono text-sm shadow-glow md:absolute md:top-4 ${i % 2 ? "md:-left-[18px]" : "md:-right-[18px]"}`}>{i + 1}</span>
            <div className="glass glow-card w-full rounded-2xl p-6"><h3 className="font-display text-lg">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>
          </div>
        ))}
      </section>
    </>
  );
}
