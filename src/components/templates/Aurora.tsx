"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, Code2, Cpu, Database, GraduationCap, Layers, MapPin, Mail, Shield, Wrench } from "lucide-react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Magnetic, Reveal, SplitText, Tilt, Typewriter, useScrollSpy } from "../ui";
import { ContactRows, Faq, Footer, Photo, mailto } from "../common";

const Scene = dynamic(() => import("../scenes").then((m) => m.AuroraScene), { ssr: false });
const ids = ["home", "about", "skills", "projects", "experience", "contact"] as const;
const skillIcons = [Code2, Layers, Cpu, Database, Wrench];

export default function Aurora() {
  const { c, t } = useApp();
  const active = useScrollSpy([...ids]);
  const nav: [string, string][] = [["about", t.nav.about], ["skills", t.nav.skills], ["projects", t.nav.projects], ["experience", t.nav.experience], ["contact", t.nav.contact]];
  return (
    <div className="font-sans">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:pr-64">
          <a href="#home" className="flex items-center gap-2 font-grotesk text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-sm font-black text-on">NC</span>
            <span className="hidden sm:block">{profile.name}</span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map(([id, l]) => (
              <a key={id} href={`#${id}`} className={`relative px-3 py-2 text-sm ${active === id ? "text-fg" : "text-muted hover:text-fg"}`}>
                {l}
                {active === id && <motion.span layoutId="aurnav" className="absolute inset-x-3 -bottom-px h-[2px] bg-accent" />}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_40%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[.07] [background-image:linear-gradient(var(--fg)_1px,transparent_1px),linear-gradient(90deg,var(--fg)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
        <Scene className="absolute inset-y-0 right-0 w-full opacity-35 lg:w-[58%] lg:opacity-100" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-accent [animation:pulse-ring_1.8s_infinite]" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
              {c.status}
            </motion.div>
            <p className="text-lg text-muted">{c.hello}</p>
            <h1 className="font-grotesk text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
              <span className="block overflow-hidden"><SplitText text={profile.first} delay={0.1} /></span>
              <span className="block overflow-hidden"><SplitText text={profile.last} className="grad-text" delay={0.35} /></span>
            </h1>
            <p className="mt-5 h-8 font-grotesk text-xl font-semibold text-accent sm:text-2xl"><Typewriter words={c.roles} /></p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{c.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic><a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-on shadow-[0_10px_40px_-10px_var(--accent)]">{t.work} <ArrowRight size={16} /></a></Magnetic>
              <Magnetic><a href={mailto} className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-6 py-3.5 text-sm font-bold">{t.hire} <Mail size={16} /></a></Magnetic>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "NestJS", "Python", "Java"].map((s) => (
                <span key={s} className="rounded-lg border border-line bg-card px-3 py-1.5 font-mono text-xs text-muted">{s}</span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <Tilt max={8} className="rounded-[2rem]">
              <div className="relative rounded-[2rem] border border-line bg-card p-3 backdrop-blur">
                <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-accent2/40 opacity-60" />
                <Photo className="relative aspect-square w-full rounded-[1.5rem] object-cover" />
              </div>
              <div className="absolute -bottom-6 left-1/2 grid w-[92%] -translate-x-1/2 grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-bg/80 p-3 text-center backdrop-blur-xl" style={{ transform: "translateZ(60px)" }}>
                {c.stats.slice(0, 3).map((s) => (
                  <div key={s.label} className="px-1">
                    <div className="font-grotesk text-2xl font-black text-accent"><Counter to={s.value} suffix={s.suffix} /></div>
                    <div className="text-[10px] leading-tight text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
            </Tilt>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <Tilt className="rounded-3xl border border-line bg-card p-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.25em] text-accent"><span className="h-px w-8 bg-accent" />{t.aboutTitle}</div>
              <div className="grid grid-cols-2 gap-3">
                {c.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-line bg-bg/50 p-4">
                    <div className="font-grotesk text-3xl font-black text-fg"><Counter to={s.value} suffix={s.suffix} /></div>
                    <div className="mt-1 text-xs text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
              <ContactRows cls="mt-6" />
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-grotesk text-3xl font-black sm:text-5xl">{c.role}<span className="text-accent">.</span></h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">{c.strengths.map((s) => <span key={s} className="rounded-full border border-line bg-card px-4 py-1.5 text-xs font-medium">{s}</span>)}</div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-7xl px-5 py-24">
        <Reveal><h2 className="text-center font-grotesk text-3xl font-black sm:text-5xl">{t.skillsTitle}</h2></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.skills.map((g, i) => {
            const I = skillIcons[i % skillIcons.length];
            return (
              <Reveal key={g.title} delay={i * 0.06}>
                <Tilt className="h-full rounded-2xl border border-line bg-card p-6">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent"><I size={22} /></div>
                  <h3 className="font-grotesk text-lg font-bold">{g.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="rounded-md bg-bg/60 px-2.5 py-1 text-xs text-muted">{s}</span>)}</div>
                </Tilt>
              </Reveal>
            );
          })}
          <Reveal delay={0.3}>
            <div className="h-full rounded-2xl border border-line bg-card p-6">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent"><Shield size={22} /></div>
              <h3 className="font-grotesk text-lg font-bold">{t.languages}</h3>
              <ul className="mt-3 space-y-2 text-sm">{c.languages.map((l) => <li key={l.name} className="flex justify-between border-b border-line pb-2"><span>{l.name}</span><span className="text-muted">{l.level}</span></li>)}</ul>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-10 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {c.levels.map((l) => (
            <div key={l.name}>
              <div className="mb-1.5 flex justify-between text-sm"><span>{l.name}</span><span className="font-mono text-muted">{l.value}%</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-line"><motion.div initial={{ width: 0 }} whileInView={{ width: `${l.value}%` }} viewport={{ once: true }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }} className="h-full rounded-full bg-gradient-to-r from-accent to-accent2" /></div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-7xl px-5 py-24">
        <Reveal><h2 className="font-grotesk text-3xl font-black sm:text-5xl">{t.projectsTitle}</h2></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {c.projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <Tilt className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6">
                <div className="relative mb-5 h-36 overflow-hidden rounded-xl bg-gradient-to-br from-accent/25 via-accent2/10 to-transparent">
                  <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(var(--fg)_1px,transparent_1px)] [background-size:16px_16px]" />
                  <span className="absolute bottom-3 left-4 font-grotesk text-5xl font-black text-fg/10 transition group-hover:text-accent/40">0{i + 1}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-bg/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">{p.tag}</span>
                </div>
                <h3 className="flex items-center justify-between font-grotesk text-xl font-bold">{p.title}{p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={p.title} className="text-muted transition hover:text-accent"><ArrowUpRight size={18} /></a>}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">{s}</span>)}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">{t.projectsSoon}</p>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-5xl px-5 py-24">
        <Reveal><h2 className="text-center font-grotesk text-3xl font-black sm:text-5xl">{t.expTitle}</h2></Reveal>
        <div className="relative mt-14 space-y-10 pl-8 before:absolute before:left-[11px] before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent">
          {c.experience.map((e, i) => (
            <Reveal key={e.role + e.org} delay={0.05}>
              <div className="relative">
                <span className="absolute -left-8 top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-accent bg-bg text-accent">{i === 0 ? <Briefcase size={11} /> : <span className="h-1.5 w-1.5 rounded-full bg-accent" />}</span>
                <div className="rounded-2xl border border-line bg-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-grotesk text-lg font-bold">{e.role}</h3><span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-xs text-accent">{e.period}</span></div>
                  <p className="text-sm font-semibold text-accent2">{e.org} · <span className="text-muted">{e.type}</span></p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 grid gap-4 sm:grid-cols-3">
          {c.education.map((e) => (
            <div key={e.title} className="rounded-2xl border border-line bg-card p-5">
              <GraduationCap className="mb-3 text-accent" size={22} />
              <div className="text-sm font-bold">{e.title}</div>
              <div className="mt-1 text-xs text-muted">{e.school} · {e.period}</div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* FAQ + CTA */}
      <section className="mx-auto max-w-3xl px-5 py-16">
        <Reveal><h2 className="mb-8 text-center font-grotesk text-3xl font-black">{t.faqTitle}</h2><Faq /></Reveal>
      </section>
      <section id="contact" className="px-5 pb-8 pt-16">
        <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent/25 via-card to-accent2/20 p-10 text-center sm:p-16">
          <h2 className="font-grotesk text-3xl font-black sm:text-5xl">{t.contactTitle}</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">{t.contactText}</p>
          <Magnetic className="mt-8"><a href={mailto} className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 font-bold text-on">{profile.email} <ArrowRight size={18} /></a></Magnetic>
          <p className="mt-6 text-xs text-muted">{t.refs}</p>
        </Reveal>
      </section>
      <Footer />
    </div>
  );
}
