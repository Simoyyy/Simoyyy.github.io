"use client";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/data/profile";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { GithubIcon, ExternalIcon } from "./Icons";

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-brand-400/30 bg-ink-800 p-7 shadow-2xl shadow-brand-600/20">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold gradient-text">{p.title}</h3>
            <p className="text-white/60">{p.subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full border border-white/15 px-3 py-1 text-white/70 hover:text-white">✕</button>
        </div>
        {p.award && <p className="mt-4 inline-block rounded-full bg-amber-400/15 px-4 py-1 text-sm text-amber-300">🏆 {p.award}</p>}
        <p className="mt-4 leading-relaxed text-white/75">{p.summary}</p>
        <ul className="mt-5 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-white/75"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />{h}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon /> Source code</a>}
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary"><ExternalIcon /> Watch demo</a>}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [sel, setSel] = useState<Project | null>(null);
  return (
    <section id="projects" className="section">
      <Reveal><h2 className="section-title">Featured <span className="gradient-text">projects</span></h2></Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <TiltCard onClick={() => setSel(p)} className="glass cursor-pointer overflow-hidden">
              <div className="relative h-44 overflow-hidden bg-gradient-to-br from-brand-700 via-brand-900 to-ink-900">
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(p.image)} alt={p.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl font-black tracking-tight text-white/20">{p.title}</div>
                )}
                {p.award && <span className="absolute right-3 top-3 rounded-full bg-amber-400/90 px-3 py-1 text-xs font-semibold text-black">🏆 {p.award}</span>}
              </div>
              <div className="relative p-6">
                <p className="text-xs text-brand-300">{p.year}</p>
                <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-white/65">{p.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}</div>
                <p className="mt-5 text-sm font-medium text-brand-300 transition group-hover:translate-x-1">View details →</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
        <Reveal delay={200}>
          <div className="flex h-full min-h-[18rem] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 p-6 text-center text-white/50">
            <span className="text-4xl">🚀</span>
            <p className="mt-3 font-semibold text-white/70">More projects coming soon</p>
            <p className="text-sm">Networking labs, home lab and more</p>
          </div>
        </Reveal>
      </div>
      {sel && <Modal p={sel} onClose={() => setSel(null)} />}
    </section>
  );
}
