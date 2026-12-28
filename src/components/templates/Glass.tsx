"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Counter, Magnetic, Reveal, SplitText, Tilt, Typewriter, useScrollSpy } from "../ui";
import { ContactRows, Footer, Photo } from "../common";

const Scene = dynamic(() => import("../scenes").then((m) => m.GlassScene), { ssr: false });
const ids = ["home", "about", "skills", "projects", "experience", "contact"];

const panel = "rounded-3xl border border-line bg-card backdrop-blur-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.12)]";

export default function Glass() {
  const { c, t, lang } = useApp();
  const active = useScrollSpy(ids);
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const nav: [string, string][] = [["about", t.nav.about], ["skills", t.nav.skills], ["projects", t.nav.projects], ["experience", t.nav.experience], ["contact", t.nav.contact]];
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${f.msg}\n\n— ${f.name} (${f.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio — " + f.name)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <div className="relative font-outfit">
      <div className="fixed inset-0 -z-0 bg-[radial-gradient(60%_50%_at_20%_10%,color-mix(in_srgb,var(--accent)_20%,transparent),transparent),radial-gradient(50%_50%_at_90%_60%,color-mix(in_srgb,var(--accent2)_22%,transparent),transparent)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-90"><Scene className="h-full w-full" /></div>

      <header className="fixed left-1/2 top-4 z-40 w-[min(92vw,820px)] -translate-x-1/2 md:-translate-x-[58%]">
        <div className={`${panel} flex items-center justify-between rounded-full px-5 py-2.5`}>
          <a href="#home" className="text-lg font-bold tracking-wide text-accent">NC<span className="text-fg">.</span></a>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map(([id, l]) => (
              <a key={id} href={`#${id}`} className={`relative rounded-full px-3.5 py-1.5 text-sm ${active === id ? "text-on" : "text-muted hover:text-fg"}`}>
                {active === id && <motion.span layoutId="glassnav" className="absolute inset-0 rounded-full bg-accent" />}
                <span className="relative">{l}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-28">
        {/* hero */}
        <section id="home" className="scroll-mt-28">
          <Tilt max={4} className={`${panel} relative overflow-hidden p-6 sm:p-12`}>
            <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent"><Sparkles size={13} />{c.status}</div>
                <h1 className="text-3xl font-extrabold uppercase leading-[1.05] sm:text-5xl">
                  <span className="block">{c.role.split(" & ")[0]} &</span>
                  <span className="block">{c.role.split(" & ")[1]}</span>
                  <span className="grad-text block"><SplitText text={profile.first} delay={0.2} /></span>
                  <span className="grad-text block"><SplitText text={profile.last} delay={0.4} /></span>
                </h1>
                <p className="mt-4 h-7 text-lg font-medium text-accent"><Typewriter words={c.roles} /></p>
                <p className="mt-3 max-w-lg text-muted">{c.tagline}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Magnetic><a href="#projects" className="rounded-xl border border-accent bg-accent/15 px-6 py-3 text-sm font-bold uppercase tracking-wider text-accent shadow-[0_0_30px_-6px_var(--accent)] transition hover:bg-accent hover:text-on">{t.work}</a></Magnetic>
                  <Magnetic><a href="#contact" className="rounded-xl border border-line px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-card">{t.hire}</a></Magnetic>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-xs">
                <div className="absolute -inset-4 rounded-full bg-accent/20 blur-3xl" />
                <Photo className="relative aspect-[4/5] w-full rounded-3xl border border-line object-cover object-top" />
                <div className={`${panel} absolute -left-6 bottom-6 w-44 rounded-2xl p-3 [animation:floaty_5s_ease-in-out_infinite]`}>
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
        <section id="about" className="mt-6 grid scroll-mt-28 gap-6 md:grid-cols-[1.4fr_1fr]">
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
        <section id="skills" className="mt-16 scroll-mt-28">
          <Reveal><h2 className="mb-6 text-center text-3xl font-bold">{t.skillsTitle}</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {c.skills.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.05}>
                <Tilt className={`${panel} h-full p-6`}>
                  <h3 className="mb-4 text-lg font-semibold text-accent">{g.title}</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {g.items.map((s) => (
                      <motion.span key={s} whileHover={{ y: -4, scale: 1.06 }} className="cursor-default rounded-xl border border-line bg-bg/40 px-3.5 py-2 text-sm">{s}</motion.span>
                    ))}
                  </div>
                </Tilt>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <div className={`${panel} h-full p-6`}>
                <h3 className="mb-4 text-lg font-semibold text-accent">{t.strengths}</h3>
                <div className="flex flex-wrap gap-2">{c.strengths.map((s) => <span key={s} className="rounded-full bg-accent/10 px-3 py-1.5 text-xs text-accent">{s}</span>)}</div>
                <h3 className="mb-3 mt-6 text-lg font-semibold text-accent">{t.languages}</h3>
                <div className="flex gap-3">{c.languages.map((l) => <span key={l.name} className="rounded-xl border border-line px-3 py-2 text-sm">{l.name} <span className="text-muted">· {l.level}</span></span>)}</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* projects carousel */}
        <section id="projects" className="mt-16 scroll-mt-28">
          <Reveal><h2 className="mb-6 text-center text-3xl font-bold">{t.projectsTitle}</h2></Reveal>
          <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 [scrollbar-width:thin]">
            {c.projects.map((p, i) => (
              <motion.article key={p.title} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="snap-start">
                <Tilt className={`${panel} flex h-full w-[300px] flex-col p-6 sm:w-[360px]`}>
                  <div className="mb-4 flex items-center justify-between"><span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">{p.tag}</span><span className="text-3xl font-black text-fg/10">0{i + 1}</span></div>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-md border border-line px-2 py-0.5 text-[11px] text-muted">{s}</span>)}</div>
                  {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">{t.open} <ArrowUpRight size={15} /></a>}
                </Tilt>
              </motion.article>
            ))}
          </div>
          <p className="text-center text-sm text-muted">{t.projectsSoon}</p>
        </section>

        {/* process timeline */}
        <section id="experience" className="mt-16 scroll-mt-28">
          <Reveal><h2 className="mb-8 text-center text-3xl font-bold">{t.expTitle}</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {c.experience.map((e, i) => (
              <Reveal key={e.role + e.org} delay={i * 0.06}>
                <div className={`${panel} relative h-full p-6`}>
                  <span className="absolute -top-3 left-6 grid h-8 w-8 place-items-center rounded-lg border border-accent bg-bg text-sm font-bold text-accent shadow-[0_0_20px_var(--accent)]">0{i + 1}</span>
                  <div className="mt-2 font-mono text-xs text-accent">{e.period}</div>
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
        <section id="contact" className="mt-16 scroll-mt-28">
          <div className={`${panel} grid gap-8 p-6 sm:p-10 md:grid-cols-2`}>
            <div>
              <h2 className="text-3xl font-bold">{t.contactTitle}</h2>
              <p className="mt-2 text-muted">{t.contactText}</p>
              <ContactRows cls="mt-6" />
            </div>
            <form onSubmit={send} className="space-y-3">
              {[["name", lang === "fr" ? "Nom" : "Name", "text"], ["email", "Email", "email"]].map(([k, ph, ty]) => (
                <input key={k} required type={ty} placeholder={ph} value={f[k as "name" | "email"]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="w-full rounded-xl border border-line bg-bg/40 px-4 py-3 text-sm outline-none transition focus:border-accent focus:shadow-[0_0_20px_-6px_var(--accent)]" />
              ))}
              <textarea required rows={5} placeholder="Message" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} className="w-full resize-none rounded-xl border border-line bg-bg/40 px-4 py-3 text-sm outline-none transition focus:border-accent focus:shadow-[0_0_20px_-6px_var(--accent)]" />
              <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-bold uppercase tracking-wider text-on shadow-[0_0_30px_-8px_var(--accent)]">{lang === "fr" ? "Envoyer" : "Send"} <Send size={15} /></button>
              <p className="text-center text-[11px] text-muted">{t.refs}</p>
            </form>
          </div>
        </section>
      </div>
      <Footer cls="relative z-10 mt-10" />
    </div>
  );
}
