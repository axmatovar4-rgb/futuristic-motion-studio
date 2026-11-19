import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PageHero, Placeholder } from "@/components/site/PageHero";
import { academy } from "@/lib/academy";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Aloqa — CodeLab Academy" },
      { name: "description", content: "CodeLab Academy bilan bog'lanish: ish vaqti, manzil va aloqa ma'lumotlari." },
      { property: "og:title", content: "Aloqa — CodeLab Academy" },
      { property: "og:description", content: "CodeLab Academy bilan bog'lanish: ish vaqti, manzil va aloqa ma'lumotlari." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const schema = z.object({
  name: z.string().trim().min(2, "Ism kamida 2 ta harf bo'lsin").max(80),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{9,16}$/, "Telefon raqamni to'g'ri kiriting"),
  message: z.string().trim().max(1000).optional(),
});

function Page() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const info = [
    ["Manzil", academy.address],
    ["Telefon", academy.phone],
    ["Email", academy.email],
    ["Ish kunlari", academy.days],
    ["Ish vaqti", academy.hours],
    ["Tushlik", academy.lunch],
  ] as const;
  return (
    <>
      <PageHero tag="ALOQA" title={<>Keling, <span className="text-gradient">tanishamiz</span></>} />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
        <div className="glass reveal space-y-5 rounded-3xl p-8">
          {info.map(([k, v]) => (
            <div key={k}><p className="font-mono text-xs uppercase tracking-widest text-accent">{k}</p><p className="mt-1">{v ?? <Placeholder />}</p></div>
          ))}
        </div>
        <form
          noValidate
          className="glass reveal space-y-4 rounded-3xl p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const r = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
            if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message]))); return; }
            setErrors({}); setSent(true);
          }}
        >
          <h2 className="font-display text-xl">Ariza qoldirish</h2>
          <p className="placeholder-tag inline-block">DEMO: arizalar hali saqlanmaydi</p>
          {(["name", "phone"] as const).map((f) => (
            <label key={f} className="block">
              <span className="text-sm text-muted-foreground">{f === "name" ? "Ismingiz" : "Telefon"}</span>
              <input name={f} className="mt-1 w-full rounded-xl border border-input bg-background/60 px-4 py-3 outline-none focus:border-primary focus:shadow-glow" />
              {errors[f] && <span className="mt-1 block text-sm text-destructive">{errors[f]}</span>}
            </label>
          ))}
          <label className="block"><span className="text-sm text-muted-foreground">Xabar</span>
            <textarea name="message" rows={4} className="mt-1 w-full rounded-xl border border-input bg-background/60 px-4 py-3 outline-none focus:border-primary" />
          </label>
          <button className="btn-neon w-full justify-center">Yuborish</button>
          {sent && <p className="page-enter text-sm text-accent">Rahmat! Ma'lumotlar tekshiruvdan o'tdi.</p>}
        </form>
      </section>
    </>
  );
}
