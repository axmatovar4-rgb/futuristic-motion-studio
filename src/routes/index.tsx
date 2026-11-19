import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexus — Futuristic Experience" },
      { name: "description", content: "Interaktiv, animatsiyali futuristik veb-sayt." },
      { property: "og:title", content: "Nexus — Futuristic Experience" },
      { property: "og:description", content: "Interaktiv, animatsiyali futuristik veb-sayt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    let w = (c.width = innerWidth), h = (c.height = innerHeight);
    const m = { x: -999, y: -999 };
    const pts = Array.from({ length: 90 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6 }));
    const col = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 2; p.y += dy / d * 2; }
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 130) { ctx.globalAlpha = 1 - d / 130; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); ctx.globalAlpha = 1; }
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    const mv = (e: MouseEvent) => { m.x = e.clientX; m.y = e.clientY; };
    const rs = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    addEventListener("mousemove", mv); addEventListener("resize", rs);
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mv); removeEventListener("resize", rs); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 -z-10 opacity-60" />;
}

function TiltCard({ title, text, n }: { title: string; text: string; n: string }) {
  const [t, setT] = useState("");
  return (
    <div
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; setT(`perspective(800px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`); }}
      onMouseLeave={() => setT("")}
      style={{ transform: t }}
      className="glass reveal rounded-2xl p-8 transition-transform duration-200"
    >
      <span className="font-mono text-sm text-primary">{n}</span>
      <h3 className="mt-4 font-display text-2xl">{title}</h3>
      <p className="mt-3 text-muted-foreground">{text}</p>
    </div>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: .15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const s = () => setScrolled(scrollY / (document.body.scrollHeight - innerHeight || 1));
    addEventListener("scroll", s);
    return () => { io.disconnect(); removeEventListener("scroll", s); };
  }, []);
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="fixed left-0 top-0 z-50 h-0.5 bg-primary shadow-glow" style={{ width: `${scrolled * 100}%` }} />
      <Particles />
      <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-8 py-5 glass">
        <span className="font-display text-xl tracking-widest text-glow">NEXUS</span>
        <div className="hidden gap-8 font-mono text-sm text-muted-foreground md:flex">
          {["Haqida", "Imkoniyatlar", "Aloqa"].map((l) => <a key={l} href={`#${l}`} className="hover:text-primary transition-colors">{l}</a>)}
        </div>
      </nav>

      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="orb" />
        <p className="reveal font-mono text-sm tracking-[0.4em] text-primary">// SYSTEM ONLINE</p>
        <h1 className="reveal mt-6 font-display text-6xl leading-none md:text-8xl">
          Kelajak <span className="text-gradient">shu yerda</span>
        </h1>
        <p className="reveal mt-6 max-w-xl text-lg text-muted-foreground">Matn keyinroq qo'shiladi. Bu yerda saytingizning asosiy g'oyasi bo'ladi.</p>
        <a href="#Haqida" className="reveal btn-neon mt-10">Boshlash →</a>
      </section>

      <section id="Haqida" className="mx-auto max-w-5xl px-6 py-32">
        <h2 className="reveal font-display text-4xl md:text-5xl">Haqida</h2>
        <p className="reveal mt-6 text-xl text-muted-foreground">Bu bo'lim mazmuni siz aytganingizdan keyin to'ldiriladi.</p>
      </section>

      <section id="Imkoniyatlar" className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        <TiltCard n="01" title="Tezlik" text="Qisqa tavsif matni." />
        <TiltCard n="02" title="Aql" text="Qisqa tavsif matni." />
        <TiltCard n="03" title="Dizayn" text="Qisqa tavsif matni." />
      </section>

      <section id="Aloqa" className="px-6 py-32 text-center">
        <h2 className="reveal font-display text-5xl text-glow">Bog'laning</h2>
        <a href="mailto:hello@example.com" className="reveal btn-neon mt-10 inline-block">hello@example.com</a>
      </section>
      <footer className="py-8 text-center font-mono text-xs text-muted-foreground">© 2026 NEXUS</footer>
    </div>
  );
}
