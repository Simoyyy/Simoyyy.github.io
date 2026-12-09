import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-800/60 to-ink-800 p-10 text-center sm:p-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
          <h2 className="relative text-3xl font-bold sm:text-5xl">Let&apos;s <span className="gradient-text">work together</span></h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/70">I&apos;m looking for my first role. If you have an opening or just want to say hi, my inbox is open.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary"><MailIcon /> {profile.email}</a>
            {profile.phone && <a href={`tel:${profile.phoneLink}`} className="btn-ghost"><PhoneIcon /> {profile.phone}</a>}
            {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost"><LinkedinIcon /> LinkedIn</a>}
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon /> GitHub</a>
          </div>
        </div>
      </Reveal>
      <p className="mt-10 text-center text-sm text-white/40">© {new Date().getFullYear()} {profile.fullName}. Built with Next.js & Tailwind.</p>
    </section>
  );
}
