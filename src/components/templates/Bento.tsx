"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Marquee, Magnetic, Reveal, SplitText, Tilt } from "../ui";
import { ContactRows, Faq, Footer, Photo, mailto } from "../common";

const Scene = dynamic(() => import("../scenes").then((m) => m.BentoScene), { ssr: false });
const tile = "rounded-[28px] border border-line bg-card";

export default function Bento() {
  const { c, t } = useApp();
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div className="font-brico">
      <header className="fixed left-0 top-0 z-40 flex h-16 w-full items-center px-5 md:pr-64">
        <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm text-on">N</span>{profile.name}</a>
        <nav className="ml-auto hidden gap-5 text-sm font-semibold text-muted lg:flex">
          {([["skills", t.nav.skills], ["work", t.nav.projects], ["journey", t.nav.experience], ["contact", t.nav.contact]] as const).map(([id, l]) => <a key={id} href={`#${id}`} className="hover:text-accent">{l}</a>)}
        </nav>
      </header>

      <div id="top" className="mx-auto max-w-7xl px-4 pb-10 pt-20">
        <div className="grid auto-rows-[minmax(120px,auto)] grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* name */}
          <Reveal className={`${tile} relative overflow-hidden p-8 md:col-span-6 lg:col-span-8 lg:row-span-2`}>
            <p className="text-xs font-bold uppercase tracking-[.3em] text-accent">Portfolio · {c.role}</p>
            <h1 className="mt-4 text-[clamp(3rem,10vw,8rem)] font-extrabold uppercase leading-[.88] tracking-tighter">
              <span className="block overflow-hidden"><SplitText text={profile.first} /></span>
              <span className="block overflow-hidden italic text-accent"><SplitText text={profile.last} delay={0.3} /></span>
            </h1>
            <p className="mt-6 max-w-xl border-l-4 border-accent pl-4 text-lg text-muted">{c.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic><a href="#work" className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-on">{t.work}</a></Magnetic>
              <Magnetic><a href={mailto} className="flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-bold"><Mail size={15} />{t.hire}</a></Magnetic>
            </div>
          </Reveal>
          {/* photo */}
          <Reveal delay={0.1} className={`${tile} relative overflow-hidden md:col-span-3 lg:col-span-4 lg:row-span-3`}>
            <div className="absolute inset-x-0 top-0 h-3/4 rounded-b-[999px] bg-accent" />
            <Photo className="relative h-full min-h-[360px] w-full object-cover object-top transition duration-500 hover:mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent" />
            <div className="absolute bottom-4 left-5 text-sm font-semibold"><span className="mb-1 flex items-center gap-1 text-accent"><MapPin size={14} />{profile.location}</span>{c.status}</div>
          </Reveal>
          {/* 3D */}
          <Reveal delay={0.15} className={`${tile} relative min-h-[220px] overflow-hidden md:col-span-3 lg:col-span-4`}>
            <Scene className="absolute inset-0" />
            <span className="pointer-events-none absolute left-5 top-4 text-xs font-bold uppercase tracking-widest text-muted">3D · Three.js</span>
          </Reveal>
          {/* stats */}
          {c.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className={`md:col-span-3 lg:col-span-2 ${i === 0 ? "lg:col-span-2" : ""}`}>
              <Tilt className={`flex h-full flex-col justify-between rounded-[28px] border border-line p-5 ${i % 2 === 0 ? "bg-accent text-on" : "bg-card"}`}>
                <div className="text-5xl font-extrabold tracking-tighter"><Counter to={s.value} suffix={s.suffix} /></div>
                <div className="text-xs font-semibold opacity-80">{s.label}</div>
              </Tilt>
            </Reveal>
          ))}
          {/* about */}
          <Reveal className={`${tile} p-7 md:col-span-6 lg:col-span-8`}>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-accent">{t.aboutTitle}</h2>
            <div className="space-y-3 text-sm leading-relaxed text-muted">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
        </div>

        {/* skills marquee */}
        <div id="skills" className="my-4 scroll-mt-20 overflow-hidden rounded-[28px] border border-line bg-accent py-5 text-3xl font-extrabold uppercase tracking-tight text-on sm:text-5xl">
          <Marquee items={c.skills.flatMap((g) => g.items)} />
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {c.skills.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <div className={`${tile} h-full p-5`}>
                <h3 className="mb-3 text-sm font-extrabold uppercase text-accent">{g.title}</h3>
                <ul className="space-y-1.5 text-sm text-muted">{g.items.map((s) => <li key={s} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-sm bg-accent" />{s}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* projects */}
        <h2 id="work" className="mb-6 mt-20 scroll-mt-20 text-5xl font-extrabold uppercase tracking-tighter sm:text-7xl">{t.projectsTitle}<span className="text-accent">.</span></h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {c.projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <Tilt max={6} className={`${tile} group flex h-full min-h-[260px] flex-col p-6 transition-colors hover:bg-accent hover:text-on`}>
                <div className="flex items-start justify-between text-xs font-bold uppercase tracking-widest opacity-70"><span>{p.tag}</span><span>0{i + 1}</span></div>
                <h3 className="mt-6 text-3xl font-extrabold leading-none tracking-tight">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm opacity-75">{p.desc}</p>
                <div className="mt-4 flex items-end justify-between gap-2"><div className="flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-full border border-current/30 px-2.5 py-0.5 text-[11px]">{s}</span>)}</div>{p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={p.title} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg text-bg transition group-hover:rotate-45"><ArrowUpRight size={18} /></a>}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">{t.projectsSoon}</p>

        {/* experience rows */}
        <h2 id="journey" className="mb-6 mt-20 scroll-mt-20 text-5xl font-extrabold uppercase tracking-tighter sm:text-7xl">{t.expTitle}<span className="text-accent">.</span></h2>
        <div className="divide-y divide-line border-y border-line">
          {c.experience.map((e, i) => (
            <motion.div key={e.role + e.org} onHoverStart={() => setHover(i)} onHoverEnd={() => setHover(null)} className="group cursor-default py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className={`text-2xl font-extrabold tracking-tight transition-all sm:text-4xl ${hover === i ? "translate-x-3 text-accent" : ""}`}>{e.role}</h3>
                <span className="font-mono text-sm text-muted">{e.period}</span>
              </div>
              <div className="text-sm font-semibold text-accent">{e.org} · {e.type}</div>
              <motion.ul initial={false} animate={{ height: hover === i ? "auto" : 0, opacity: hover === i ? 1 : 0 }} className="overflow-hidden text-sm text-muted [@media(hover:none)]:!h-auto [@media(hover:none)]:!opacity-100">
                {e.points.map((p) => <li key={p} className="pt-2">— {p}</li>)}
              </motion.ul>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{c.education.map((e) => <div key={e.title} className={`${tile} p-5`}><b>{e.title}</b><div className="mt-1 text-xs text-muted">{e.school} · {e.period}</div></div>)}</div>

        {/* faq + contact */}
        <div className="mt-20 grid gap-4 lg:grid-cols-2">
          <div className={`${tile} p-7`}><h2 className="mb-5 text-2xl font-extrabold uppercase">{t.faqTitle}</h2><Faq /></div>
          <div id="contact" className="scroll-mt-20 rounded-[28px] border border-line bg-accent p-7 text-on">
            <h2 className="text-5xl font-extrabold uppercase leading-[.9] tracking-tighter sm:text-6xl">{t.contactTitle}</h2>
            <p className="mt-3 opacity-80">{t.contactText}</p>
            <a href={mailto} className="mt-6 inline-flex items-center gap-2 rounded-full bg-on px-6 py-3 font-bold text-accent">{profile.email}<ArrowUpRight size={16} /></a>
            <div className="mt-6 rounded-2xl bg-bg/10 p-4 text-on [&_*]:!text-on [&_span.grid]:!bg-on/10"><ContactRows /></div>
            <p className="mt-4 text-xs opacity-70">{t.refs}</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
