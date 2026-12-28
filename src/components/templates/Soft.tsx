"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { BadgeCheck, Briefcase, Code2, Database, GraduationCap, Github, Globe, Layers, Mail, MapPin, Rocket } from "lucide-react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Magnetic, Reveal, Tilt } from "../ui";
import { ContactRows, Faq, Footer, Photo, mailto } from "../common";

const Scene = dynamic(() => import("../scenes").then((m) => m.SoftScene), { ssr: false });
const card = "rounded-3xl border border-line bg-card backdrop-blur-xl shadow-[0_10px_40px_-18px_color-mix(in_srgb,var(--accent)_50%,transparent)]";

export default function Soft() {
  const { c, t } = useApp();
  const quick = [
    { i: Code2, l: t.nav.skills, h: "#skills" },
    { i: Rocket, l: t.nav.projects, h: "#projects" },
    { i: Briefcase, l: t.nav.experience, h: "#experience" },
    { i: Mail, l: t.nav.contact, h: "#contact" },
  ];
  return (
    <div className="relative font-outfit">
      <div className="pointer-events-none fixed inset-0 z-0"><Scene className="h-full w-full opacity-80" /></div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(50%_40%_at_20%_0%,color-mix(in_srgb,var(--accent)_30%,transparent),transparent),radial-gradient(40%_40%_at_100%_30%,color-mix(in_srgb,var(--accent2)_26%,transparent),transparent)]" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-4 pt-8">
        {/* profile */}
        <section className="text-center">
          <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 14 }} className="relative mx-auto h-44 w-44">
            <div className="blob absolute -inset-3 bg-gradient-to-br from-accent to-accent2 opacity-60 blur-xl" />
            <div className="blob absolute inset-0 overflow-hidden border-4 border-bg shadow-2xl"><Photo className="h-full w-full object-cover object-top" /></div>
            <span className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-accent text-on shadow-lg"><BadgeCheck size={20} /></span>
          </motion.div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-1 font-serif text-xl italic text-accent">{c.role}</p>
          <p className="mx-auto mt-3 max-w-md text-muted">{c.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} className="text-accent" />{profile.location}</p>
          <div className="mt-5 flex justify-center gap-3">
            {[[Github, profile.github], [Globe, profile.site], [Mail, mailto]].map(([I, h], k) => { const Ic = I as typeof Mail; return <Magnetic key={k}><a href={h as string} target={k < 2 ? "_blank" : undefined} rel="noopener noreferrer" aria-label={h as string} className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card text-accent shadow-md transition hover:bg-accent hover:text-on"><Ic size={20} /></a></Magnetic>; })}
          </div>
        </section>

        {/* quick links */}
        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quick.map(({ i: I, l, h }, k) => (
            <motion.a key={l} href={h} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.08 }} whileHover={{ y: -6, scale: 1.04 }} whileTap={{ scale: 0.96 }} className={`${card} flex flex-col items-center gap-2 p-4 text-sm font-semibold`}>
              <I className="text-accent" size={24} />{l}
            </motion.a>
          ))}
        </section>

        {/* featured */}
        <Reveal className="mt-5">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent2 p-7 text-on shadow-xl">
            <span className="rounded-full bg-on/15 px-3 py-1 text-xs font-bold">★ {c.status}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight">{c.role}</h2>
            <p className="mt-2 max-w-md text-sm opacity-90">{c.about[0]}</p>
            <a href={mailto} className="mt-5 inline-flex rounded-full bg-on px-5 py-2.5 text-sm font-bold text-accent">{t.hire} →</a>
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
          </div>
        </Reveal>

        <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {c.stats.map((s) => <Reveal key={s.label}><Tilt className={`${card} p-4 text-center`}><div className="text-3xl font-extrabold text-accent"><Counter to={s.value} suffix={s.suffix} /></div><div className="mt-1 text-[11px] text-muted">{s.label}</div></Tilt></Reveal>)}
        </section>

        <section id="skills" className="mt-10 scroll-mt-6">
          <h2 className="mb-3 text-center font-serif text-3xl italic">{t.skillsTitle}</h2>
          <div className="space-y-3">
            {c.skills.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.04}>
                <div className={`${card} p-5`}><div className="mb-3 flex items-center gap-2 font-bold">{[Code2, Layers, Database, Rocket, Briefcase][i % 5] && <Layers size={16} className="text-accent" />}{g.title}</div><div className="flex flex-wrap gap-2">{g.items.map((s) => <motion.span key={s} whileHover={{ scale: 1.1, rotate: -2 }} className="cursor-default rounded-full bg-accent/12 px-3.5 py-1.5 text-sm text-accent">{s}</motion.span>)}</div></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-10 scroll-mt-6">
          <h2 className="mb-3 text-center font-serif text-3xl italic">{t.projectsTitle}</h2>
          <div className="space-y-3">
            {c.projects.map((p, i) => (
              <Reveal key={p.title} delay={0.03 * i}>
                <motion.a href={p.link} target={p.link ? "_blank" : undefined} rel="noopener noreferrer" whileHover={{ x: 6 }} className={`${card} group flex items-center gap-4 p-4 ${p.link ? "" : "pointer-events-none"}`}>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-xl font-extrabold text-on transition group-hover:rotate-6">{p.title[0]}</span>
                  <span className="min-w-0 flex-1"><span className="block font-bold">{p.title} <span className="ml-1 text-xs font-medium text-accent">{p.tag}</span></span><span className="block truncate text-sm text-muted">{p.desc}</span><span className="mt-1 block text-[11px] text-muted">{p.stack.join(" · ")}</span></span>
                </motion.a>
              </Reveal>
            ))}
          </div>
          <p className="mt-3 text-center text-sm text-muted">{t.projectsSoon}</p>
        </section>

        <section id="experience" className="mt-10 scroll-mt-6">
          <h2 className="mb-3 text-center font-serif text-3xl italic">{t.expTitle}</h2>
          <div className="space-y-3">
            {c.experience.map((e) => (
              <Reveal key={e.role + e.org}><div className={`${card} p-5`}><div className="flex flex-wrap justify-between gap-1"><b>{e.role}</b><span className="text-xs text-accent">{e.period}</span></div><div className="text-sm text-muted">{e.org}</div><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">{e.points.map((p) => <li key={p}>{p}</li>)}</ul></div></Reveal>
            ))}
            {c.education.map((e) => <Reveal key={e.title}><div className={`${card} flex items-center gap-3 p-4`}><GraduationCap className="text-accent" /><div><div className="font-semibold">{e.title}</div><div className="text-xs text-muted">{e.school} · {e.period}</div></div></div></Reveal>)}
          </div>
        </section>

        <section className="mt-10"><h2 className="mb-3 text-center font-serif text-3xl italic">{t.faqTitle}</h2><Faq /></section>

        <section id="contact" className="mt-10 scroll-mt-6">
          <Reveal><div className="rounded-3xl bg-gradient-to-r from-accent to-accent2 p-6 text-on shadow-xl"><h2 className="text-2xl font-extrabold">{t.contactTitle}</h2><p className="text-sm opacity-90">{t.contactText}</p><a href={mailto} className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-on px-5 py-3 text-sm font-bold text-accent"><span className="truncate">{profile.email}</span><Mail size={18} /></a></div></Reveal>
          <div className={`${card} mt-3 p-5`}><ContactRows /><p className="mt-4 text-xs text-muted">{t.refs}</p></div>
        </section>
      </div>
      <Footer cls="relative z-10" />
    </div>
  );
}
