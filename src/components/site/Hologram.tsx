import { useState } from "react";

export function Hologram({ size = 360 }: { size?: number }) {
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <div
      className="relative mx-auto"
      style={{ width: size, height: size, perspective: 900 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setT({ x: ((e.clientY - r.top) / r.height - .5) * -40, y: ((e.clientX - r.left) / r.width - .5) * 40 }); }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
    >
      <div className="absolute inset-0 transition-transform duration-300" style={{ transform: `rotateX(${t.x}deg) rotateY(${t.y}deg)`, transformStyle: "preserve-3d" }}>
        <div className="holo absolute inset-0">
          {[0, 1, 2, 3, 4].map((i) => <div key={i} className="holo-ring" />)}
        </div>
        <div className="holo-core" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-3xl text-glow">{"</>"}</span>
      </div>
    </div>
  );
}
