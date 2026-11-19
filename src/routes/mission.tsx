import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { academy } from "@/lib/academy";
import { Brain, Rocket, Compass } from "lucide-react";

export const Route = createFileRoute("/mission")({
  head: () => ({
    meta: [
      { title: "Maqsad va qadriyatlar — CodeLab Academy" },
      { name: "description", content: "CodeLab Academy falsafasi: mustaqil fikrlaydigan va loyiha yarata oladigan avlod." },
      { property: "og:title", content: "Maqsad va qadriyatlar — CodeLab Academy" },
      { property: "og:description", content: "CodeLab Academy falsafasi: mustaqil fikrlaydigan va loyiha yarata oladigan avlod." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const values = [
    { icon: Brain, t: "Mustaqil fikrlash", d: "Tayyor javob emas — muammoni o'zi tahlil qila olish." },
    { icon: Rocket, t: "O'z loyihasini yaratish", d: "Bilim amaliy loyihalarga aylanadi." },
    { icon: Compass, t: "Har kimga o'z tezligi", d: "Mavzu tushunilmaguncha keyingisiga o'tilmaydi." },
  ];
  return (
    <>
      <PageHero tag="MAQSAD" title={<>Bilim emas — <span className="text-gradient">fikrlash</span></>}>{academy.philosophy}</PageHero>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.t} className="glass glow-card reveal rounded-3xl p-8">
            <v.icon className="text-secondary" size={32} />
            <h3 className="mt-6 font-display text-xl">{v.t}</h3>
            <p className="mt-3 text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
