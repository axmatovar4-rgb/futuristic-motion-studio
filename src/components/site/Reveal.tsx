import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 },
    );
    const t = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
        (el as HTMLElement).style.transitionDelay = `${(i % 4) * 90}ms`;
        io.observe(el);
      });
    }, 30);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
}
