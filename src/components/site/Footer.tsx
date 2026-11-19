import { Link } from "@tanstack/react-router";
import { academy, nav } from "@/lib/academy";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-lg tracking-widest">CODE<span className="text-gradient">LAB</span> ACADEMY</p>
          <p className="mt-3 text-sm text-muted-foreground">Bolalar uchun dasturlash, sun'iy intellekt va raqamli texnologiyalar akademiyasi.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-xs">
          {nav.map((n) => <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-accent">{n.label}</Link>)}
        </div>
        <div className="space-y-1 font-mono text-xs text-muted-foreground">
          <p>{academy.days}</p>
          <p>Ish vaqti: {academy.hours}</p>
          <p>Tushlik: {academy.lunch}</p>
        </div>
      </div>
      <p className="pb-8 text-center font-mono text-xs text-muted-foreground">© 2026 {academy.name}</p>
    </footer>
  );
}
