import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Placeholder } from "@/components/site/PageHero";
import { FolderCode } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "O'quvchilar loyihalari — CodeLab Academy" },
      { name: "description", content: "CodeLab Academy o'quvchilari tomonidan yaratilgan loyihalar." },
      { property: "og:title", content: "O'quvchilar loyihalari — CodeLab Academy" },
      { property: "og:description", content: "CodeLab Academy o'quvchilari tomonidan yaratilgan loyihalar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero tag="LOYIHALAR" title={<>O'quvchilar <span className="text-gradient">yaratgan</span> loyihalar</>}>
        Haqiqiy o'quvchi loyihalari platformaga qo'shilgach shu yerda ko'rinadi.
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass reveal flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-3xl border-dashed p-8 text-center">
            <FolderCode className="text-muted-foreground" size={40} />
            <Placeholder label={`Loyiha ${i}`} />
            <p className="text-sm text-muted-foreground">Rasm, nom va muallif qo'shiladi</p>
          </div>
        ))}
      </section>
    </>
  );
}
