import type { ReactNode } from "react";

export function PageHero({ tag, title, children }: { tag: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-40">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="orb left-1/2 top-10 h-80 w-80 -translate-x-1/2" />
      <div className="mx-auto max-w-4xl text-center">
        <p className="reveal font-mono text-xs tracking-[0.4em] text-accent">// {tag}</p>
        <h1 className="reveal mt-5 font-display text-4xl leading-tight md:text-6xl">{title}</h1>
        {children && <div className="reveal mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export function Placeholder({ label = "To'ldiriladi" }: { label?: string }) {
  return <span className="placeholder-tag">{label}</span>;
}
