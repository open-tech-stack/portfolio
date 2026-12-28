"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Briefcase, Code2, Database, GraduationCap, Github, Globe, Layers, Mail, MapPin, MessageCircle, Palette, Rocket, Server, Sparkles, Smartphone } from "lucide-react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { waUrl } from "@/lib/contact";
import { Counter, Magnetic, Reveal, Tilt } from "../ui";
import { ContactRows, Faq, Footer, MailButton, Photo, useProjectFilter } from "../common";
import { Nav } from "../Nav";
import { ProjectThumb } from "../Mock";
import { ContactForm } from "../ContactForm";

const Scene = dynamic(() => import("../scenes").then((m) => m.SoftScene), { ssr: false });
const card = "rounded-3xl border border-line bg-card backdrop-blur-xl shadow-[0_14px_40px_-18px_rgba(120,60,200,.45)]";
const CANDY = ["from-[#ff4fa3] to-[#ff8a5c]", "from-[#35e0ff] to-[#5b7cff]", "from-[#ffb02e] to-[#ff5f6d]", "from-[#8b5cff] to-[#ff4fa3]", "from-[#3dff9a] to-[#35c8ff]"];
const ICONS = [Code2, Layers, Database, Server, Smartphone, Palette];

export default function Soft() {
  const { c, t, setProj } = useApp();
  const { list, bar } = useProjectFilter();
  const quick = [
    { i: Code2, l: t.nav.skills, h: "#skills" },
    { i: Rocket, l: t.nav.projects, h: "#projects" },
    { i: Briefcase, l: t.nav.experience, h: "#experience" },
    { i: Mail, l: t.nav.contact, h: "#contact" },
  ];
  return (
    <div id="top" className="relative font-outfit">
      {/* animated candy mesh */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="mesh-blob -left-20 -top-20 h-[55vh] w-[55vh] bg-accent [animation:meshA_14s_ease-in-out_infinite]" />
        <div className="mesh-blob -right-24 top-1/4 h-[50vh] w-[50vh] bg-accent2 [animation:meshB_17s_ease-in-out_infinite]" />
        <div className="mesh-blob bottom-0 left-1/4 h-[45vh] w-[45vh] bg-[#ffb02e] opacity-50 [animation:meshA_19s_ease-in-out_infinite_reverse]" />
        <Scene className="absolute inset-0 h-full w-full" />
      </div>
      <Nav variant="soft" logo={<span className="flex items-center gap-2 font-extrabold"><span className="rainbow grid h-9 w-9 place-items-center rounded-2xl text-sm text-white">N</span><span className="hidden sm:block">{profile.first}</span></span>} />

      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-4 pt-24">
        <section id="about" className="text-center">
          <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 14 }} className="relative mx-auto h-52 w-52 sm:h-60 sm:w-60">
            <div className="rainbow blob absolute -inset-2 opacity-90 blur-[2px]" />
            <div className="blob absolute inset-0 bg-gradient-to-br from-[#ffd1ec] via-[#ffe9a8] to-[#b7f0ff]" />
            <Photo className="absolute inset-x-[4%] bottom-0 z-10 w-[92%] [filter:drop-shadow(0_10px_16px_rgba(60,0,120,.35))]" />
            <span className="absolute bottom-2 right-1 z-20 grid h-10 w-10 place-items-center rounded-full bg-accent text-on shadow-lg ring-4 ring-bg"><BadgeCheck size={22} /></span>
          </motion.div>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl"><span className="rainbow-text">{profile.name}</span></h1>
          <p className="mt-1 font-serif text-xl italic text-accent">{c.role}</p>
          <p className="mx-auto mt-3 max-w-md text-muted">{c.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} className="text-accent" />{profile.location}</p>
          <div className="mt-5 flex justify-center gap-3">
            <Magnetic><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card text-accent shadow-md transition hover:-rotate-6 hover:bg-accent hover:text-on"><Github size={20} /></a></Magnetic>
            <Magnetic><a href={profile.site} target="_blank" rel="noopener noreferrer" aria-label="Open Numeric" className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card text-accent shadow-md transition hover:rotate-6 hover:bg-accent hover:text-on"><Globe size={20} /></a></Magnetic>
            <Magnetic><MailButton className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card text-accent shadow-md transition hover:-rotate-6 hover:bg-accent hover:text-on"><Mail size={20} /></MailButton></Magnetic>
            <Magnetic><a href={waUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card text-[#25d366] shadow-md transition hover:rotate-6 hover:bg-[#25d366] hover:text-white"><MessageCircle size={20} /></a></Magnetic>
          </div>
        </section>

        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quick.map(({ i: I, l, h }, k) => (
            <motion.a key={l} href={h} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.08 }} whileHover={{ y: -8, scale: 1.05, rotate: k % 2 ? 2 : -2 }} whileTap={{ scale: 0.95 }} className={`${card} flex flex-col items-center gap-2 p-4 text-sm font-bold`}>
              <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${CANDY[k]} text-white shadow-lg`}><I size={22} /></span>{l}
            </motion.a>
          ))}
        </section>

        <Reveal className="mt-5">
          <div className="rainbow relative overflow-hidden rounded-3xl p-7 text-white shadow-xl">
            <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold backdrop-blur">★ {c.status}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight">{c.role}</h2>
            <div className="mt-2 max-w-md space-y-2 text-sm text-white/95">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
            <MailButton className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#c01868] transition hover:scale-105">{t.hire} →</MailButton>
            <Sparkles className="absolute right-5 top-5 animate-pulse text-white/80" />
          </div>
        </Reveal>

        <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {c.stats.map((s, i) => <Reveal key={s.label}><Tilt className={`${card} p-4 text-center`}><div className={`bg-gradient-to-br ${CANDY[i]} bg-clip-text text-4xl font-extrabold text-transparent`}><Counter to={s.value} suffix={s.suffix} /></div><div className="mt-1 text-[11px] font-medium text-muted">{s.label}</div></Tilt></Reveal>)}
        </section>

        <section id="skills" className="mt-12">
          <h2 className="mb-4 text-center font-serif text-4xl italic"><span className="rainbow-text">{t.skillsTitle}</span></h2>
          <div className="space-y-3">
            {c.skills.map((g, i) => {
              const I = ICONS[i % ICONS.length];
              return (
                <Reveal key={g.title} delay={i * 0.04}>
                  <div className={`${card} p-5`}><div className="mb-3 flex items-center gap-3 font-bold"><span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${CANDY[i % 5]} text-white shadow`}><I size={18} /></span>{g.title}</div>
                    <div className="flex flex-wrap gap-2">{g.items.map((s, k) => <motion.span key={s} whileHover={{ scale: 1.12, rotate: k % 2 ? 3 : -3 }} className={`cursor-default rounded-full bg-gradient-to-r ${CANDY[(i + k) % 5]} px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm`}>{s}</motion.span>)}</div></div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h2 className="mb-4 text-center font-serif text-4xl italic"><span className="rainbow-text">{t.projectsTitle}</span></h2>
          <div className="mb-4 flex justify-center">{bar({ on: "rainbow text-white shadow-lg", off: "border border-line bg-card text-muted hover:text-fg" })}</div>
          <motion.div layout className="grid gap-4 sm:grid-cols-2">
            {list.map(({ p, i }, k) => (
              <motion.div layout key={p.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }}>
                <Tilt max={6} onClick={() => setProj(i)} label={`${t.details}: ${p.title}`} className={`${card} group flex h-full flex-col overflow-hidden p-3`}>
                  <ProjectThumb p={p} />
                  <div className="flex flex-1 flex-col p-3">
                    <div className="flex items-center justify-between"><span className={`rounded-full bg-gradient-to-r ${CANDY[k % 5]} px-2.5 py-0.5 text-[11px] font-bold text-white`}>{p.tag}</span><ArrowUpRight size={18} className="text-accent transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
                    <h3 className="mt-2 text-xl font-extrabold">{p.title}</h3>
                    <p className="mt-1 flex-1 text-sm text-muted">{p.desc}</p>
                    <p className="mt-2 text-[11px] font-medium text-muted">{p.stack.slice(0, 4).join(" · ")}</p>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
          <p className="mt-3 text-center text-sm text-muted">{t.projectsSoon}</p>
        </section>

        <section id="experience" className="mt-12">
          <h2 className="mb-4 text-center font-serif text-4xl italic"><span className="rainbow-text">{t.expTitle}</span></h2>
          <div className="space-y-3">
            {c.experience.map((e, i) => (
              <Reveal key={e.role + e.org}><div className={`${card} border-l-[6px] p-5`} style={{ borderLeftColor: ["#ff4fa3", "#35e0ff", "#ffb02e"][i % 3] }}><div className="flex flex-wrap justify-between gap-1"><b>{e.role}</b><span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">{e.period}</span></div><div className="text-sm text-muted">{e.org}</div><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">{e.points.map((p) => <li key={p}>{p}</li>)}</ul></div></Reveal>
            ))}
            {c.education.map((e, i) => <Reveal key={e.title}><div className={`${card} flex items-center gap-3 p-4`}><span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${CANDY[(i + 2) % 5]} text-white`}><GraduationCap size={20} /></span><div><div className="font-semibold">{e.title}</div><div className="text-xs text-muted">{e.school} · {e.period}</div></div></div></Reveal>)}
          </div>
        </section>

        <section className="mt-12"><h2 className="mb-4 text-center font-serif text-4xl italic"><span className="rainbow-text">{t.faqTitle}</span></h2><Faq /></section>

        <section id="contact" className="mt-12">
          <Reveal><div className="rainbow rounded-3xl p-6 text-white shadow-xl"><h2 className="text-3xl font-extrabold">{t.contactTitle}</h2><p className="text-sm text-white/90">{t.contactText}</p><div className="mt-4 rounded-2xl bg-bg p-5 text-fg"><ContactForm /></div></div></Reveal>
          <div className={`${card} mt-3 p-5`}><ContactRows /><p className="mt-4 text-xs text-muted">{t.refs}</p></div>
        </section>
      </div>
      <Footer cls="relative z-10" />
    </div>
  );
}
