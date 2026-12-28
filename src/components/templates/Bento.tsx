"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Marquee, Magnetic, Reveal, SplitText, Tilt } from "../ui";
import { ContactRows, Faq, Footer, MailButton, Photo, useProjectFilter } from "../common";
import { Nav } from "../Nav";
import { ProjectThumb } from "../Mock";
import { ContactForm } from "../ContactForm";

const Scene = dynamic(() => import("../scenes").then((m) => m.BentoScene), { ssr: false });
const tile = "rounded-[28px] border border-line bg-card";

export default function Bento() {
  const { c, t, setProj } = useApp();
  const { list, bar } = useProjectFilter();
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div id="top" className="font-brico">
      <Nav variant="bento" logo={<span className="flex items-center gap-2 font-extrabold tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm text-on">N</span><span className="hidden sm:block">{profile.name}</span></span>} />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20">
        <div className="grid auto-rows-[minmax(120px,auto)] grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          <Reveal className={`${tile} relative overflow-hidden p-6 sm:p-8 md:col-span-6 lg:col-span-8 lg:row-span-2`}>
            <p className="text-xs font-bold uppercase tracking-[.3em] text-accent">Portfolio · {c.role}</p>
            <h1 className="mt-4 text-[clamp(2.8rem,10vw,8rem)] font-extrabold uppercase leading-[.88] tracking-tighter">
              <span className="block overflow-hidden"><SplitText text={profile.first} /></span>
              <span className="block overflow-hidden italic text-accent"><SplitText text={profile.last} delay={0.3} /></span>
            </h1>
            <p className="mt-6 max-w-xl border-l-4 border-accent pl-4 text-lg text-muted">{c.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic><a href="#projects" className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-on transition hover:shadow-[0_10px_30px_-8px_var(--accent)]">{t.work}</a></Magnetic>
              <Magnetic><MailButton className="flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-bold transition hover:border-accent hover:text-accent"><Mail size={15} />{t.hire}</MailButton></Magnetic>
            </div>
          </Reveal>
          <Reveal delay={0.1} className={`${tile} relative overflow-hidden md:col-span-3 lg:col-span-4 lg:row-span-3`}>
            <div className="absolute inset-x-8 bottom-0 top-10 rounded-t-[999px] bg-accent" />
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(var(--fg)_1px,transparent_1px)] [background-size:14px_14px]" />
            <Photo className="relative z-10 mx-auto h-full min-h-[360px] w-full max-w-[420px] object-contain object-bottom [filter:drop-shadow(0_14px_22px_rgba(0,0,0,.4))]" />
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-bg/90 to-transparent px-5 pb-4 pt-12 text-sm font-semibold"><span className="mb-1 flex items-center gap-1 text-accent"><MapPin size={14} />{profile.location}</span>{c.status}</div>
          </Reveal>
          <Reveal delay={0.15} className={`${tile} relative min-h-[220px] overflow-hidden md:col-span-3 lg:col-span-4`}>
            <Scene className="absolute inset-0" />
            <span className="pointer-events-none absolute left-5 top-4 text-xs font-bold uppercase tracking-widest text-muted">3D · Three.js</span>
          </Reveal>
          {c.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className="md:col-span-3 lg:col-span-2">
              <Tilt className={`flex h-full flex-col justify-between rounded-[28px] border border-line p-5 ${i % 2 === 0 ? "bg-accent text-on" : "bg-card"}`}>
                <div className="text-5xl font-extrabold tracking-tighter"><Counter to={s.value} suffix={s.suffix} /></div>
                <div className="text-xs font-semibold opacity-80">{s.label}</div>
              </Tilt>
            </Reveal>
          ))}
          <Reveal id="about" className={`${tile} p-7 md:col-span-6 lg:col-span-8`}>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-accent">{t.aboutTitle}</h2>
            <div className="space-y-3 text-sm leading-relaxed text-muted">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
        </div>

        <div id="skills" className="my-4 overflow-hidden rounded-[28px] border border-line bg-accent py-5 text-3xl font-extrabold uppercase tracking-tight text-on sm:text-5xl">
          <Marquee items={c.skills.flatMap((g) => g.items)} />
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {c.skills.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <div className={`${tile} h-full p-5 transition hover:-translate-y-1 hover:border-accent`}>
                <h3 className="mb-3 text-sm font-extrabold uppercase text-accent">{g.title}</h3>
                <ul className="space-y-1.5 text-sm text-muted">{g.items.map((s) => <li key={s} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-sm bg-accent" />{s}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div id="projects" className="mb-6 mt-20 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-5xl font-extrabold uppercase tracking-tighter sm:text-7xl">{t.projectsTitle}<span className="text-accent">.</span></h2>
          {bar({ on: "bg-accent text-on", off: "border border-line text-muted hover:border-accent hover:text-fg" })}
        </div>
        <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map(({ p, i }, k) => (
            <motion.div layout key={p.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ delay: (k % 3) * 0.06 }}>
              <Tilt max={5} onClick={() => setProj(i)} label={`${t.details}: ${p.title}`} className={`${tile} group flex h-full flex-col p-4 transition-colors hover:border-accent`}>
                <ProjectThumb p={p} />
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <div className="flex items-start justify-between text-xs font-bold uppercase tracking-widest text-accent"><span>{p.tag}</span><span className="text-muted">0{i + 1}</span></div>
                  <h3 className="mt-3 text-3xl font-extrabold leading-none tracking-tight">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted">{p.desc}</p>
                  <div className="mt-4 flex items-end justify-between gap-2"><div className="flex flex-wrap gap-1.5">{p.stack.slice(0, 3).map((s) => <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">{s}</span>)}</div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-on transition group-hover:rotate-45"><ArrowUpRight size={18} /></span></div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>
        <p className="mt-6 text-center text-sm text-muted">{t.projectsSoon}</p>

        <h2 id="experience" className="mb-6 mt-20 text-5xl font-extrabold uppercase tracking-tighter sm:text-7xl">{t.expTitle}<span className="text-accent">.</span></h2>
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

        <div className="mt-20 grid gap-4 lg:grid-cols-2">
          <div className={`${tile} p-7`}><h2 className="mb-5 text-2xl font-extrabold uppercase">{t.faqTitle}</h2><Faq /></div>
          <div id="contact" className="rounded-[28px] border border-line bg-accent p-7 text-on">
            <h2 className="text-5xl font-extrabold uppercase leading-[.9] tracking-tighter sm:text-6xl">{t.contactTitle}</h2>
            <p className="mt-3 opacity-80">{t.contactText}</p>
            <div className="mt-6 rounded-2xl bg-bg p-5 text-fg"><ContactForm /></div>
            <p className="mt-4 text-xs opacity-70">{t.refs}</p>
          </div>
        </div>
        <div className={`${tile} mt-4 p-7`}><ContactRows cls="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3 [&>li]:min-w-0" /></div>
      </div>
      <Footer />
    </div>
  );
}
