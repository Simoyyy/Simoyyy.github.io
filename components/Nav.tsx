"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = ["about", "skills", "projects", "experience", "certificates", "contact"];

export default function Nav() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "border-b border-white/10 bg-ink-900/70 backdrop-blur-lg" : ""}`}>
      <div className="absolute left-0 top-0 h-[3px] bg-gradient-to-r from-brand-400 to-fuchsia-500" style={{ width: `${progress}%` }} />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-lg font-bold tracking-tight">
          <span className="gradient-text">{profile.monogram}</span>
          <span className="text-brand-400">.</span>
        </a>
        <ul className="hidden gap-1 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`}
                className={`rounded-full px-4 py-2 text-sm capitalize transition ${active === l ? "bg-brand-500/20 text-brand-200" : "text-white/70 hover:text-white"}`}>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-lg p-2 md:hidden">
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>
      {open && (
        <ul className="border-t border-white/10 bg-ink-900/95 px-5 py-3 backdrop-blur-lg md:hidden">
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)} className="block py-3 capitalize text-white/80">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
