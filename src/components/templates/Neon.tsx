"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Globe, Mail } from "lucide-react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Marquee, Magnetic, Reveal, Tilt, Typewriter, useScrollSpy } from "../ui";
import { ContactRows, Faq, Footer, Photo, mailto } from "../common";

const Scene = dynamic(() => import("../scenes").then((m) => m.NeonScene), { ssr: false });
const ids = ["home", "about", "skills", "projects", "experience", "contact"];

export default function Neon() {
  const { c, t } = useApp();
  const active = useScrollSpy(ids);
  const nav: [string, string][] = [["about", t.nav.about], ["skills", t.nav.skills], ["projects", t.nav.projects], ["experience", t.nav.experience], ["contact", t.nav.contact]];
  const all = c.skills.flatMap((g) => g.items);
  return (
    <div className="relative font-grotesk">
      <div className="pointer-events-none fixed inset-0 z-0"><Scene className="h-full w-full" /></div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(70%_60%_at_80%_10%,color-mix(in_srgb,var(--accent)_25%,transparent),transparent),radial-gradient(50%_50%_at_0%_90%,color-mix(in_srgb,var(--accent2)_18%,transparent),transparent)]" />

      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:pr-64">
          <a href="#home" className="flex items-center gap-2 text-xl font-bold"><span className="grad-text text-2xl font-black">N</span>{profile.first}</a>
          <nav className="hidden items-center gap-6 md:flex">
            {nav.map(([id, l]) => (
              <a key={id} href={`#${id}`} className={`relative text-sm ${active === id ? "text-accent2" : "text-muted hover:text-fg"}`}>{l}{active === id && <motion.span layoutId="neonnav" className="absolute -bottom-1 left-0 right-0 h-px bg-accent2 shadow-[0_0_8px_var(--accent2)]" />}</a>
            ))}
          </nav>
        </div>
      </header>

      <div className="relative z-10">
        <section id="home" className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pt-24 md:grid-cols-2">
          <div>
            <p className="font-mono text-sm tracking-[.3em] text-accent2">{c.hello.toUpperCase()}</p>
            <h1 className="mt-3 text-5xl font-black leading-none sm:text-7xl">
              I&apos;m <span className="grad-text [text-shadow:0_0_40px_color-mix(in_srgb,var(--accent)_50%,transparent)]">{profile.first}</span>
              <span className="mt-2 block text-3xl font-bold sm:text-4xl">{c.role}</span>
            </h1>
            <p className="mt-5 h-7 text-lg text-accent2"><Typewriter words={c.roles} /></p>
            <p className="mt-3 max-w-lg text-muted">{c.tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic><a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-7 py-3.5 font-bold text-on shadow-[0_0_40px_-6px_var(--accent)]">{t.hire} <ArrowRight size={17} /></a></Magnetic>
              {[[Github, profile.github], [Globe, profile.site], [Mail, mailto]].map(([I, h], i) => {
                const Ic = I as typeof Mail;
                return <Magnetic key={i}><a href={h as string} target={i < 2 ? "_blank" : undefined} rel="noopener noreferrer" aria-label={h as string} className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card transition hover:border-accent2 hover:text-accent2 hover:shadow-[0_0_20px_var(--accent2)]"><Ic size={18} /></a></Magnetic>;
              })}
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="blob absolute inset-4 bg-gradient-to-br from-accent to-accent2 opacity-70 blur-2xl" />
            <div className="blob absolute inset-0 overflow-hidden border-2 border-accent2/60 shadow-[0_0_60px_-10px_var(--accent)]"><Photo className="h-full w-full scale-105 object-cover object-top" /></div>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} className="absolute -inset-5 rounded-full border border-dashed border-accent2/50"><span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-accent2 shadow-[0_0_14px_var(--accent2)]" /></motion.div>
          </div>
        </section>

        <div className="border-y border-line bg-bg/60 py-4 font-mono text-sm text-muted backdrop-blur"><Marquee items={all} /></div>

        <section id="about" className="mx-auto max-w-7xl px-5 py-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Reveal>
              <p className="font-mono text-xs tracking-[.3em] text-accent2">{t.aboutTitle.toUpperCase()}</p>
              <h2 className="mt-2 text-4xl font-black sm:text-5xl">{c.role.split(" & ")[0]} <span className="grad-text">&amp; {c.role.split(" & ")[1]}</span></h2>
              <div className="mt-5 space-y-3 text-muted">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
              <ContactRows cls="mt-8 grid sm:grid-cols-2 gap-x-6 [&>li]:mb-0" />
            </Reveal>
            <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
              {c.stats.map((s) => (
                <Tilt key={s.label} className="rounded-2xl border border-line bg-card p-6 backdrop-blur">
                  <div className="grad-text text-4xl font-black"><Counter to={s.value} suffix={s.suffix} /></div>
                  <div className="mt-1 text-xs text-muted">{s.label}</div>
                </Tilt>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-5 py-20">
          <Reveal><p className="font-mono text-xs tracking-[.3em] text-accent2">{t.skillsTitle.toUpperCase()}</p><h2 className="mt-2 text-4xl font-black sm:text-5xl">{t.skillsTitle} <span className="grad-text">&amp; Expertise</span></h2></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.levels.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.05}>
                <div className="rounded-2xl border border-line bg-card p-4 backdrop-blur">
                  <div className="mb-2 flex justify-between text-sm font-semibold"><span>{l.name}</span><span className="text-accent2">{l.value}%</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-line"><motion.div initial={{ width: 0 }} whileInView={{ width: `${l.value}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="h-full rounded-full bg-gradient-to-r from-accent2 to-accent shadow-[0_0_14px_var(--accent)]" /></div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {c.skills.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.05}>
                <Tilt className="h-full rounded-2xl border border-line bg-card p-5 backdrop-blur">
                  <h3 className="mb-3 font-bold text-accent2">{g.title}</h3>
                  <div className="flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="rounded-lg border border-line px-2.5 py-1 text-xs hover:border-accent hover:text-accent">{s}</span>)}</div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-5 py-24">
          <Reveal><p className="font-mono text-xs tracking-[.3em] text-accent2">PORTFOLIO</p><h2 className="mt-2 text-4xl font-black sm:text-5xl">{t.projectsTitle}</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.07}>
                <Tilt className="group glow-border flex h-full flex-col rounded-2xl border border-line bg-card p-6 backdrop-blur">
                  <div className="font-mono text-xs text-accent2">0{i + 1} / {p.tag}</div>
                  <h3 className="mt-2 text-2xl font-extrabold transition group-hover:grad-text">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] text-accent2">{s}</span>)}</div>
                  {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-accent2">{t.open} <ArrowRight size={14} /></a>}
                </Tilt>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted">{t.projectsSoon}</p>
        </section>

        <section id="experience" className="mx-auto max-w-4xl px-5 py-24">
          <Reveal><h2 className="text-center text-4xl font-black sm:text-5xl">{t.expTitle}</h2></Reveal>
          <div className="relative mt-12 space-y-8">
            <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-accent via-accent2 to-transparent md:left-1/2" />
            {c.experience.map((e, i) => (
              <Reveal key={e.role + e.org}>
                <div className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-10" : "md:pr-10 md:text-right"}`}>
                  <span className={`absolute top-6 h-3 w-3 rounded-full bg-accent2 shadow-[0_0_16px_var(--accent2)] left-[10px] ${i % 2 ? "md:-left-1.5" : "md:left-auto md:-right-1.5"}`} />
                  <div className="rounded-2xl border border-line bg-card p-5 backdrop-blur">
                    <div className="font-mono text-xs text-accent2">{e.period}</div>
                    <h3 className="text-lg font-bold">{e.role}</h3>
                    <div className="text-sm text-muted">{e.org}</div>
                    <ul className={`mt-2 space-y-1 text-sm text-muted ${i % 2 ? "" : "md:[&>li]:ml-auto"}`}>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">{c.education.map((e) => <div key={e.title} className="rounded-2xl border border-line bg-card p-5 text-sm backdrop-blur"><b>{e.title}</b><div className="mt-1 text-xs text-muted">{e.school} · {e.period}</div></div>)}</div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-10"><Reveal><h2 className="mb-6 text-center text-3xl font-black">{t.faqTitle}</h2><Faq /></Reveal></section>

        <section id="contact" className="px-5 py-24">
          <Reveal className="mx-auto max-w-4xl rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/20 to-accent2/10 p-10 text-center shadow-[0_0_80px_-20px_var(--accent)] backdrop-blur sm:p-16">
            <h2 className="text-4xl font-black sm:text-6xl">{t.contactTitle}</h2>
            <p className="mt-3 text-muted">{t.contactText}</p>
            <Magnetic className="mt-8"><a href={mailto} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-9 py-4 text-lg font-bold text-on">{profile.email} <Download size={0} className="hidden" /><ArrowRight size={18} /></a></Magnetic>
            <p className="mt-6 text-xs text-muted">{t.refs}</p>
          </Reveal>
        </section>
        <Footer />
      </div>
    </div>
  );
}
