import { experience } from "@/data/profile";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal><h2 className="section-title">My <span className="gradient-text">experience</span></h2></Reveal>
      <div className="relative mt-10 border-l-2 border-brand-500/30 pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.role + e.org} delay={i * 100} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-ink-900 bg-brand-400 shadow-[0_0_14px_#a855f7]" />
            <div className="glass p-6 transition hover:border-brand-400/40">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold">{e.role}</h3>
                {e.period && <span className="chip">{e.period}</span>}
              </div>
              <p className="text-brand-300">{e.org}</p>
              <ul className="mt-4 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-white/70"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
