"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { GithubIcon, LinkedinIcon, DownloadIcon } from "./Icons";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
        }
      },
      del ? 40 : 90
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

function Photo() {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  // The image may fail before React hydrates, so onError alone can miss it.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const move = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  const initials = profile.monogram;
  return (
    <div className="animate-float">
      <div ref={ref} onMouseMove={move} onMouseLeave={() => ref.current && (ref.current.style.transform = "")}
        className="relative mx-auto h-64 w-64 transition-transform duration-200 sm:h-80 sm:w-80">
        <div className="absolute -inset-1 animate-spin360 rounded-full bg-[conic-gradient(from_0deg,#a855f7,#e879f9,#6b21a8,#a855f7)] blur-[2px]" />
        <div className="absolute inset-0 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-ink-900 bg-ink-700">
          {failed ? (
            <div className="flex h-full w-full items-center justify-center text-7xl font-bold gradient-text">{initials}</div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img ref={imgRef} src={asset(profile.photo)} alt={profile.fullName} onError={() => setFailed(true)} className="h-full w-full object-cover" />
          )}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const typed = useTyping(profile.roles);
  return (
    <section id="top" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col-reverse items-center justify-center gap-12 px-5 pb-16 pt-28 sm:px-8 md:flex-row md:justify-between">
      <div className="max-w-xl text-center md:text-left">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to opportunities
        </p>
        <h1 className="font-extrabold leading-tight tracking-tight">
          <span className="block text-2xl font-semibold text-white/80 sm:text-3xl">Hi, I&apos;m</span>
          <span className="gradient-text block text-3xl sm:text-5xl">{profile.fullName}</span>
        </h1>
        <p className="mt-4 h-9 text-xl font-medium text-white/80 sm:text-2xl">
          {typed}
          <span className="animate-blink text-brand-400">|</span>
        </p>
        <p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <a href="#projects" className="btn-primary">View my work</a>
          <a href={asset(profile.cv)} download className="btn-ghost"><DownloadIcon /> Download CV</a>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/15 p-3 transition hover:-translate-y-1 hover:border-brand-400 hover:text-brand-300"><GithubIcon /></a>
          {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/15 p-3 transition hover:-translate-y-1 hover:border-brand-400 hover:text-brand-300"><LinkedinIcon /></a>}
        </div>
      </div>
      <Photo />
    </section>
  );
}
