import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1800); return () => clearTimeout(t); }, []);
  return (
    <div className={`loader-screen ${done ? "done" : ""}`} aria-hidden={done}>
      <div className="w-64 text-center">
        <p className="font-display text-2xl tracking-[0.3em] text-gradient">CODELAB</p>
        <p className="mt-2 font-mono text-xs tracking-[0.4em] text-muted-foreground">INITIALIZING ACADEMY</p>
        <div className="mt-6 h-0.5 w-full bg-muted"><div className="loader-bar" /></div>
      </div>
    </div>
  );
}
