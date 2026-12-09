"use client";
import { useState } from "react";
import { skillGroups } from "@/data/profile";
import Reveal from "./Reveal";

export default function Skills() {
  const [active, setActive] = useState("All");
  const tabs = ["All", ...skillGroups.map((g) => g.name)];
  const groups = active === "All" ? skillGroups : skillGroups.filter((g) => g.name === active);
  return (
    <section id="skills" className="section">
      <Reveal><h2 className="section-title">My <span className="gradient-text">skills</span></h2></Reveal>
      <Reveal delay={80}>
        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t} onClick={() => setActive(t)}
              className={`rounded-full border px-4 py-2 text-sm transition ${active === t ? "border-brand-400 bg-brand-500/25 text-white" : "border-white/10 text-white/60 hover:border-brand-400/60 hover:text-white"}`}>
              {t}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.name} className="glass p-6 transition hover:border-brand-400/40">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{g.name}</h3>
              {g.learning && <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs text-amber-300">In progress</span>}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className={`chip transition hover:-translate-y-0.5 hover:bg-brand-500/25 ${g.learning ? "border-dashed" : ""}`}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
