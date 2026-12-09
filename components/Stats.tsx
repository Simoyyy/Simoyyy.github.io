"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/profile";
import Reveal from "./Reveal";

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1400;
      const tick = (t: number) => {
        const k = Math.min((t - start) / dur, 1);
        setN(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  const shown = Number.isInteger(to) ? Math.round(n) : n.toFixed(1);
  return <span ref={ref}>{shown}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="glass p-6 text-center transition hover:-translate-y-1 hover:border-brand-400/40">
              <div className="gradient-text text-4xl font-extrabold"><Count to={s.value} suffix={s.suffix} /></div>
              <div className="mt-1 font-semibold">{s.label}</div>
              <div className="text-xs text-white/50">{s.note}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
