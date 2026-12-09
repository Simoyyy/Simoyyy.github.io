import { profile, educationList } from "@/data/profile";
import Reveal from "./Reveal";
import { PinIcon } from "./Icons";

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal><h2 className="section-title">About <span className="gradient-text">me</span></h2></Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-5">
        <Reveal className="space-y-4 text-lg leading-relaxed text-white/75 md:col-span-3">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <p className="flex items-center gap-2 text-sm text-white/50"><PinIcon /> {profile.location}</p>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-sm text-white/50">Languages:</span>
            {profile.languages.map((l) => <span key={l} className="chip">{l}</span>)}
          </div>
        </Reveal>
        <Reveal delay={120} className="md:col-span-2">
          <div className="glass h-full p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-300">Education</p>
            <div className="mt-4 space-y-5">
              {educationList.map((e) => (
                <div key={e.school} className="border-l-2 border-brand-500/40 pl-4">
                  <h3 className="font-bold leading-snug">{e.programme}</h3>
                  <p className="text-sm text-white/70">{e.school}</p>
                  {e.detail && <p className="text-xs text-white/45">{e.detail}</p>}
                  <p className="mt-1 text-xs text-brand-300">{e.period}</p>
                  <div className="mt-2 flex flex-wrap gap-2">{e.points.map((p) => <span key={p} className="chip">{p}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
