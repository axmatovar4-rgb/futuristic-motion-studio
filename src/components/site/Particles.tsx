import { useEffect, useRef } from "react";

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    let w = (c.width = innerWidth), h = (c.height = innerHeight);
    const m = { x: -999, y: -999 };
    const n = innerWidth < 700 ? 40 : 80;
    const pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 }));
    const cs = getComputedStyle(document.documentElement);
    const cols = [cs.getPropertyValue("--primary"), cs.getPropertyValue("--secondary"), cs.getPropertyValue("--accent")].map((x) => x.trim());
    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
        if (d < 120 && d > 0) { p.x += (dx / d) * 2; p.y += (dy / d) * 2; }
        ctx.fillStyle = cols[i % 3]; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, 7); ctx.fill();
      });
      ctx.strokeStyle = cols[0];
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 120) { ctx.globalAlpha = (1 - d / 120) * .5; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    loop();
    const mv = (e: MouseEvent) => { m.x = e.clientX; m.y = e.clientY; };
    const rs = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    addEventListener("mousemove", mv); addEventListener("resize", rs);
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mv); removeEventListener("resize", rs); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-50" />;
}
