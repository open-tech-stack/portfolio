"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Globe, Mail, MessageCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { waUrl } from "@/lib/contact";
import { Counter, Marquee, Magnetic, Reveal, Tilt, Typewriter } from "../ui";
import { ContactRows, Faq, Footer, MailButton, Photo, useProjectFilter } from "../common";
import { Nav } from "../Nav";
import { ProjectThumb } from "../Mock";
import { ContactForm } from "../ContactForm";

const Scene = dynamic(() => import("../scenes").then((m) => m.NeonScene), { ssr: false });

export default function Neon() {
  const { c, t, setProj } = useApp();
  const { list, bar } = useProjectFilter();
  const all = c.skills.flatMap((g) => g.items);
  return (
    <div id="top" className="relative font-grotesk">
      <div className="pointer-events-none fixed inset-0 z-0"><Scene className="h-full w-full" /></div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(70%_60%_at_80%_10%,color-mix(in_srgb,var(--accent)_25%,transparent),transparent),radial-gradient(50%_50%_at_0%_90%,color-mix(in_srgb,var(--accent2)_18%,transparent),transparent)]" />
      <Nav variant="neon" logo={<span className="flex items-center gap-2 text-xl font-bold"><span className="grad-text text-3xl font-black">N</span>{profile.first}</span>} />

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
              <Magnetic><a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-7 py-3.5 font-bold text-on shadow-[0_0_40px_-6px_var(--accent)] transition hover:shadow-[0_0_60px_-4px_var(--accent2)]">{t.hire} <ArrowRight size={17} /></a></Magnetic>
              <Magnetic><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card transition hover:border-accent2 hover:text-accent2 hover:shadow-[0_0_20px_var(--accent2)]"><Github size={18} /></a></Magnetic>
              <Magnetic><a href={profile.site} target="_blank" rel="noopener noreferrer" aria-label="Open Numeric" className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card transition hover:border-accent2 hover:text-accent2 hover:shadow-[0_0_20px_var(--accent2)]"><Globe size={18} /></a></Magnetic>
              <Magnetic><MailButton className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card transition hover:border-accent2 hover:text-accent2 hover:shadow-[0_0_20px_var(--accent2)]"><Mail size={18} /></MailButton></Magnetic>
              <Magnetic><a href={waUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card transition hover:border-[#25d366] hover:text-[#25d366] hover:shadow-[0_0_20px_#25d366]"><MessageCircle size={18} /></a></Magnetic>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="blob absolute inset-4 bg-gradient-to-br from-accent to-accent2 opacity-70 blur-2xl" />
            <div className="blob absolute inset-0 border-2 border-accent2/60 bg-gradient-to-br from-accent/60 to-accent2/40 shadow-[0_0_60px_-10px_var(--accent)]" />
            <Photo className="absolute inset-x-[6%] bottom-0 z-10 w-[88%] [filter:drop-shadow(0_16px_24px_rgba(0,0,0,.5))]" />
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
              <ContactRows cls="mt-8" />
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
                  <div className="flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="rounded-lg border border-line px-2.5 py-1 text-xs transition hover:border-accent hover:text-accent">{s}</span>)}</div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-5 py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4"><div><p className="font-mono text-xs tracking-[.3em] text-accent2">PORTFOLIO</p><h2 className="mt-2 text-4xl font-black sm:text-5xl">{t.projectsTitle}</h2></div>
            {bar({ on: "bg-gradient-to-r from-accent to-accent2 text-on shadow-[0_0_20px_-4px_var(--accent)]", off: "border border-line bg-card text-muted hover:border-accent2 hover:text-accent2" })}
          </Reveal>
          <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map(({ p, i }, k) => (
              <motion.div layout key={p.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ delay: (k % 3) * 0.07 }}>
                <Tilt onClick={() => setProj(i)} label={`${t.details}: ${p.title}`} className="group glow-border flex h-full flex-col rounded-2xl border border-line bg-card p-4 backdrop-blur">
                  <ProjectThumb p={p} />
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <div className="font-mono text-xs text-accent2">0{i + 1} / {p.tag}</div>
                    <h3 className="mt-1 text-2xl font-extrabold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><div className="flex flex-wrap gap-1.5">{p.stack.slice(0, 3).map((s) => <span key={s} className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] text-accent2">{s}</span>)}</div><ArrowUpRight size={18} className="text-accent2 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
          <p className="mt-8 text-center text-sm text-muted">{t.projectsSoon}</p>
        </section>

        <section id="experience" className="mx-auto max-w-4xl px-5 py-24">
          <Reveal><h2 className="text-center text-4xl font-black sm:text-5xl">{t.expTitle}</h2></Reveal>
          <div className="relative mt-12 space-y-8">
            <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-accent via-accent2 to-transparent md:left-1/2" />
            {c.experience.map((e, i) => (
              <Reveal key={e.role + e.org}>
                <div className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-10" : "md:pr-10 md:text-right"}`}>
                  <span className={`absolute left-[10px] top-6 h-3 w-3 rounded-full bg-accent2 shadow-[0_0_16px_var(--accent2)] ${i % 2 ? "md:-left-1.5" : "md:left-auto md:-right-1.5"}`} />
                  <div className="rounded-2xl border border-line bg-card p-5 backdrop-blur transition hover:border-accent2/60">
                    <div className="font-mono text-xs text-accent2">{e.period}</div>
                    <h3 className="text-lg font-bold">{e.role}</h3>
                    <div className="text-sm text-muted">{e.org}</div>
                    <ul className="mt-2 space-y-1 text-sm text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">{c.education.map((e) => <div key={e.title} className="rounded-2xl border border-line bg-card p-5 text-sm backdrop-blur"><b>{e.title}</b><div className="mt-1 text-xs text-muted">{e.school} · {e.period}</div></div>)}</div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-10"><Reveal><h2 className="mb-6 text-center text-3xl font-black">{t.faqTitle}</h2><Faq /></Reveal></section>

        <section id="contact" className="px-5 py-24">
          <Reveal className="mx-auto max-w-5xl rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/20 to-accent2/10 p-6 shadow-[0_0_80px_-20px_var(--accent)] backdrop-blur sm:p-12">
            <div className="grid gap-10 md:grid-cols-2">
              <div><h2 className="text-4xl font-black sm:text-5xl">{t.contactTitle}</h2><p className="mt-3 text-muted">{t.contactText}</p><ContactRows cls="mt-8" /><p className="mt-5 text-xs text-muted">{t.refs}</p></div>
              <ContactForm />
            </div>
          </Reveal>
        </section>
        <Footer />
      </div>
    </div>
  );
}
