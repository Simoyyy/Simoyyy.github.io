"use client";
import { useState } from "react";
import { certificates, inProgress } from "@/data/profile";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { ExternalIcon } from "./Icons";

export default function Certificates() {
  const tags = ["All", ...Array.from(new Set(certificates.flatMap((c) => c.tags)))];
  const [tag, setTag] = useState("All");
  const list = tag === "All" ? certificates : certificates.filter((c) => c.tags.includes(tag));
  return (
    <section id="certificates" className="section">
      <Reveal><h2 className="section-title">Certificates <span className="gradient-text">& awards</span></h2></Reveal>
      {tags.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {tags.map((t) => (
            <button key={t} onClick={() => setTag(t)}
              className={`rounded-full border px-4 py-2 text-sm transition ${tag === t ? "border-brand-400 bg-brand-500/25" : "border-white/10 text-white/60 hover:border-brand-400/60"}`}>{t}</button>
          ))}
        </div>
      )}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <TiltCard className="glass p-6">
              <div className="relative">
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{c.tags.includes("Award") ? "🏆" : "🎓"}</span>
                  <span className="text-xs text-white/50">{c.year}</span>
                </div>
                <h3 className="mt-3 font-bold leading-snug">{c.title}</h3>
                <p className="text-sm text-white/60">{c.issuer}</p>
                <div className="mt-3 flex flex-wrap gap-2">{c.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm text-brand-300 hover:text-brand-200">Verify <ExternalIcon /></a>}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
      {inProgress.length > 0 && (
        <Reveal delay={150}>
          <div className="mt-8 rounded-2xl border border-dashed border-amber-300/30 bg-amber-300/5 p-6">
            <p className="text-sm font-semibold text-amber-300">Currently working towards</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {inProgress.map((c) => <span key={c} className="rounded-full border border-amber-300/30 px-3 py-1 text-sm text-amber-200">⏳ {c}</span>)}
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}
