"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Magnetic, Reveal, SplitText, Tilt, Typewriter } from "../ui";
import { ContactRows, Footer, Photo, useProjectFilter } from "../common";
import { Nav } from "../Nav";
import { ProjectThumb } from "../Mock";
import { ContactForm } from "../ContactForm";

const Scene = dynamic(() => import("../scenes").then((m) => m.GlassScene), { ssr: false });
const panel = "rounded-3xl border border-line bg-card backdrop-blur-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.12)]";

export default function Glass() {
  const { c, t, setProj } = useApp();
  const { list, bar } = useProjectFilter();
  return (
    <div id="top" className="relative overflow-x-clip font-outfit">
      {/* calm ambient background (no big 3D after the hero) */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[110px] [animation:floaty_9s_ease-in-out_infinite]" />
        <div className="absolute -right-24 top-[55vh] h-[24rem] w-[24rem] rounded-full bg-accent2/25 blur-[110px] [animation:floaty_11s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 opacity-[.05] [background-image:linear-gradient(var(--fg)_1px,transparent_1px),linear-gradient(90deg,var(--fg)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>
      {/* 3D only behind the hero, scrolls away and fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[100svh] [mask-image:linear-gradient(#000_55%,transparent)]"><Scene className="h-full w-full" /></div>

      <Nav variant="glass" logo={<span className="px-2 text-lg font-bold tracking-wide text-accent">NC<span className="text-fg">.</span></span>} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-28">
        {/* hero */}
        <section id="home">
          <Tilt max={3} className={`${panel} relative p-6 sm:p-12`}>
            <div className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent"><Sparkles size={13} />{c.status}</div>
                <h1 className="text-3xl font-extrabold uppercase leading-[1.05] sm:text-5xl">
                  <span className="block">{c.role.split(" & ")[0]} &amp;</span>
                  <span className="block">{c.role.split(" & ")[1]}</span>
                  <span className="grad-text mt-2 block"><SplitText text={profile.first} delay={0.2} /></span>
                  <span className="grad-text block"><SplitText text={profile.last} delay={0.4} /></span>
                </h1>
                <p className="mt-4 h-7 text-lg font-medium text-accent"><Typewriter words={c.roles} /></p>
                <p className="mt-3 max-w-lg text-muted">{c.tagline}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Magnetic><a href="#projects" className="rounded-xl border border-accent bg-accent/15 px-6 py-3 text-sm font-bold uppercase tracking-wider text-accent shadow-[0_0_30px_-6px_var(--accent)] transition hover:bg-accent hover:text-on">{t.work}</a></Magnetic>
                  <Magnetic><a href="#contact" className="rounded-xl border border-line px-6 py-3 text-sm font-bold uppercase tracking-wider transition hover:border-accent hover:bg-card">{t.hire}</a></Magnetic>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-xs">
                <div className="absolute inset-x-0 bottom-0 top-16 rounded-[2rem] bg-gradient-to-b from-accent/40 to-accent2/20 shadow-[0_0_70px_-10px_var(--accent)]" />
                <div className="absolute inset-x-0 bottom-0 top-16 rounded-[2rem] border border-accent/40" />
                <Photo className="relative z-10 w-full [filter:drop-shadow(0_18px_28px_rgba(0,0,0,.5))]" />
                <div className={`${panel} absolute -left-4 bottom-10 z-20 w-44 !rounded-2xl p-3 [animation:floaty_5s_ease-in-out_infinite]`}>
                  <div className="text-[10px] uppercase tracking-widest text-muted">Full-Stack</div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-line"><div className="h-full w-[92%] rounded-full bg-accent" /></div>
                  <div className="mt-2 text-[10px] uppercase tracking-widest text-muted">Data</div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-line"><div className="h-full w-[78%] rounded-full bg-accent2" /></div>
                </div>
              </div>
            </div>
          </Tilt>
        </section>

        {/* about + stats */}
        <section id="about" className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <Reveal className={`${panel} p-8`}>
            <h2 className="mb-4 text-2xl font-bold">{t.aboutTitle}</h2>
            <div className="space-y-3 text-sm leading-relaxed text-muted">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            {c.stats.map((s) => (
              <Tilt key={s.label} className={`${panel} flex flex-col justify-center p-5`}>
                <div className="text-3xl font-extrabold text-accent"><Counter to={s.value} suffix={s.suffix} /></div>
                <div className="mt-1 text-xs text-muted">{s.label}</div>
              </Tilt>
            ))}
          </Reveal>
        </section>

        {/* skills */}
        <section id="skills" className="mt-20">
          <Reveal><h2 className="mb-6 text-center text-3xl font-bold">{t.skillsTitle}</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {c.skills.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.05}>
                <Tilt className={`${panel} h-full p-6`}>
                  <h3 className="mb-4 text-lg font-semibold text-accent">{g.title}</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {g.items.map((s) => <motion.span key={s} whileHover={{ y: -4, scale: 1.06 }} className="cursor-default rounded-xl border border-line bg-bg/40 px-3.5 py-2 text-sm transition hover:border-accent hover:text-accent">{s}</motion.span>)}
                  </div>
                </Tilt>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <div className={`${panel} h-full p-6`}>
                <h3 className="mb-4 text-lg font-semibold text-accent">{t.strengths}</h3>
                <div className="flex flex-wrap gap-2">{c.strengths.map((s) => <span key={s} className="rounded-full bg-accent/10 px-3 py-1.5 text-xs text-accent">{s}</span>)}</div>
                <h3 className="mb-3 mt-6 text-lg font-semibold text-accent">{t.languages}</h3>
                <div className="flex flex-wrap gap-3">{c.languages.map((l) => <span key={l.name} className="rounded-xl border border-line px-3 py-2 text-sm">{l.name} <span className="text-muted">· {l.level}</span></span>)}</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* projects */}
        <section id="projects" className="mt-20">
          <Reveal className="mb-8 flex flex-col items-center gap-4"><h2 className="text-3xl font-bold">{t.projectsTitle}</h2>
            {bar({ wrap: "justify-center", on: "bg-accent text-on shadow-[0_0_24px_-4px_var(--accent)]", off: "border border-line text-muted hover:border-accent hover:text-fg" })}
          </Reveal>
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map(({ p, i }, k) => (
              <motion.div layout key={p.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ delay: (k % 3) * 0.07 }}>
                <Tilt onClick={() => setProj(i)} label={`${t.details}: ${p.title}`} className={`${panel} group flex h-full flex-col p-4 transition hover:border-accent/60 hover:shadow-[0_0_40px_-12px_var(--accent)]`}>
                  <ProjectThumb p={p} />
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <div className="flex items-center justify-between"><span className="rounded-full bg-accent/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">{p.tag}</span><ArrowUpRight size={18} className="text-muted transition group-hover:text-accent" /></div>
                    <h3 className="mt-3 text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.slice(0, 4).map((s) => <span key={s} className="rounded-md border border-line px-2 py-0.5 text-[11px] text-muted">{s}</span>)}</div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
          <p className="mt-6 text-center text-sm text-muted">{t.projectsSoon}</p>
        </section>

        {/* experience */}
        <section id="experience" className="mt-20">
          <Reveal><h2 className="mb-8 text-center text-3xl font-bold">{t.expTitle}</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {c.experience.map((e, i) => (
              <Reveal key={e.role + e.org} delay={i * 0.06}>
                <div className={`${panel} relative h-full p-6 pt-8`}>
                  <span className="absolute -top-3 left-6 grid h-8 w-8 place-items-center rounded-lg border border-accent bg-bg text-sm font-bold text-accent shadow-[0_0_20px_var(--accent)]">0{i + 1}</span>
                  <div className="font-mono text-xs text-accent">{e.period}</div>
                  <h3 className="mt-1 text-lg font-bold">{e.role}</h3>
                  <div className="text-sm text-muted">{e.org} · {e.type}</div>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted">{e.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">{c.education.map((e) => <div key={e.title} className={`${panel} p-5`}><div className="font-semibold">{e.title}</div><div className="text-xs text-muted">{e.school} · {e.period}</div></div>)}</div>
        </section>

        {/* contact */}
        <section id="contact" className="mt-20">
          <div className={`${panel} grid gap-8 p-6 sm:p-10 md:grid-cols-2`}>
            <div>
              <h2 className="text-3xl font-bold">{t.contactTitle}</h2>
              <p className="mt-2 text-muted">{t.contactText}</p>
              <ContactRows cls="mt-6" />
              <p className="mt-5 text-[11px] text-muted">{t.refs}</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </div>
      <Footer cls="relative z-10 mt-10" />
    </div>
  );
}
