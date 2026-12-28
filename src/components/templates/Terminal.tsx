"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { Reveal, Tilt, Typewriter, useScrollSpy } from "../ui";
import { ContactRows, Faq, Footer, Photo, mailto } from "../common";

const Scene = dynamic(() => import("../scenes").then((m) => m.TerminalScene), { ssr: false });
const ids = ["home", "about", "skills", "projects", "experience", "contact"];

function Win({ title, children, cls = "" }: { title: string; children: React.ReactNode; cls?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-card font-mono backdrop-blur ${cls}`}>
      <div className="flex items-center gap-2 border-b border-line bg-bg/60 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" /><span className="h-3 w-3 rounded-full bg-[#ffbd2e]" /><span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-3 truncate text-xs text-muted">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

/** Interactive mini shell: help, about, skills, projects, contact, theme-agnostic. */
function Shellbox() {
  const { c, t, lang } = useApp();
  const [lines, setLines] = useState<string[]>([]);
  const [v, setV] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const run = (cmd: string) => {
    const k = cmd.trim().toLowerCase();
    let out: string[] = [];
    if (k === "help") out = ["about | skills | projects | exp | contact | whoami | clear"];
    else if (k === "whoami") out = [`${profile.name} — ${c.role}`];
    else if (k === "about") out = c.about;
    else if (k === "skills") out = c.skills.map((g) => `${g.title}: ${g.items.join(", ")}`);
    else if (k === "projects") out = c.projects.map((p, i) => `${i + 1}. ${p.title} [${p.stack.join(", ")}]`);
    else if (k === "exp") out = c.experience.map((e) => `${e.period}  ${e.role} @ ${e.org}`);
    else if (k === "contact") out = [profile.email, profile.location, profile.github, profile.site];
    else if (k === "clear") return setLines([]);
    else if (k) out = [`command not found: ${k} — ${lang === "fr" ? "tapez" : "type"} help`];
    setLines((l) => [...l, `$ ${cmd}`, ...out]);
  };
  useEffect(() => { end.current?.parentElement?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [lines]);
  return (
    <div>
      <div className="h-56 overflow-y-auto pr-2 text-sm leading-relaxed text-muted">
        <p className="text-accent">{lang === "fr" ? "Bienvenue. Tapez « help »." : "Welcome. Type “help”."}</p>
        {lines.map((l, i) => <p key={i} className={l.startsWith("$") ? "text-fg" : ""}>{l}</p>)}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); run(v); setV(""); }} className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-sm">
        <span className="text-accent">nestor@portfolio:~$</span>
        <input value={v} onChange={(e) => setV(e.target.value)} aria-label="terminal" autoComplete="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent outline-none" />
      </form>
      <div className="mt-2 flex flex-wrap gap-2">{["help", "about", "skills", "projects", "contact"].map((k) => <button key={k} onClick={() => run(k)} className="rounded border border-line px-2 py-0.5 text-[11px] text-muted hover:border-accent hover:text-accent">{k}</button>)}</div>
      <span className="sr-only">{t.email}</span>
    </div>
  );
}

export default function Terminal() {
  const { c, t } = useApp();
  const active = useScrollSpy(ids);
  const nav: [string, string][] = [["about", t.nav.about], ["skills", t.nav.skills], ["projects", t.nav.projects], ["experience", t.nav.experience], ["contact", t.nav.contact]];
  return (
    <div className="relative font-mono">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[.08] [background-image:linear-gradient(var(--accent)_1px,transparent_1px)] [background-size:100%_4px]" />
      <div className="pointer-events-none fixed inset-0 z-0 [background:radial-gradient(60%_50%_at_75%_30%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent)]" />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-5 text-sm md:pr-64">
          <a href="#home" className="font-bold text-accent">~/nestor</a>
          <nav className="hidden gap-4 md:flex">{nav.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? "text-accent" : "text-muted hover:text-fg"}>{active === id ? "> " : "./"}{l.toLowerCase()}</a>)}</nav>
        </div>
      </header>
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-24">
        <section id="home" className="grid min-h-[80vh] items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm text-muted">$ whoami</p>
            <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-6xl"><span className="text-accent">{">"}</span> {profile.name}<span className="caret text-accent">_</span></h1>
            <p className="mt-4 text-xl text-accent2">{c.role}</p>
            <p className="mt-2 h-6 text-muted"><span className="text-accent">const</span> focus = <span className="text-fg">&quot;<Typewriter words={c.roles} />&quot;</span>;</p>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">{`// ${c.tagline}`}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <a href="#projects" className="rounded border border-accent bg-accent px-5 py-2.5 font-bold text-on transition hover:shadow-[0_0_30px_-4px_var(--accent)]">{t.work}</a>
              <a href={mailto} className="rounded border border-line px-5 py-2.5 transition hover:border-accent hover:text-accent">{t.hire}</a>
            </div>
          </div>
          <div className="relative h-[380px] sm:h-[460px]">
            <Scene className="absolute inset-0" />
            <div className="absolute bottom-0 right-0 w-40 overflow-hidden rounded-lg border border-accent/60 shadow-[0_0_40px_-10px_var(--accent)]"><Photo className="aspect-square w-full object-cover object-top grayscale-[.3]" /></div>
            <div className="absolute left-0 top-2 text-[11px] text-muted"><div>lat 12.37 · lon -1.52</div><div className="text-accent">{profile.location}</div></div>
          </div>
        </section>

        <section id="about" className="grid gap-5 py-20 lg:grid-cols-[1.2fr_1fr]">
          <Reveal><Win title="about.md"><div className="space-y-3 text-sm leading-relaxed text-muted">{c.about.map((p) => <p key={p}><span className="text-accent">#</span> {p}</p>)}</div></Win></Reveal>
          <Reveal delay={0.1}><Win title="~ / interactive shell"><Shellbox /></Win></Reveal>
          <Reveal className="grid grid-cols-2 gap-4 lg:col-span-2 md:grid-cols-4">
            {c.stats.map((s) => <Win key={s.label} title="stat.json"><div className="text-3xl font-bold text-accent">{s.value}{s.suffix}</div><div className="mt-1 text-xs text-muted">{s.label}</div></Win>)}
          </Reveal>
        </section>

        <section id="skills" className="py-16">
          <Reveal><h2 className="mb-6 text-2xl font-bold"><span className="text-accent">$</span> cat skills.json</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal><Win title="skills/levels.ts"><div className="space-y-3">{c.levels.map((l) => {
              const n = Math.round(l.value / 5);
              return <div key={l.name} className="text-xs"><div className="flex justify-between"><span>{l.name}</span><span className="text-accent">{l.value}%</span></div><div className="mt-1 text-accent">[{"█".repeat(n)}<span className="text-line">{"░".repeat(20 - n)}</span>]</div></div>;
            })}</div></Win></Reveal>
            <Reveal delay={0.1}><Win title="skills/stack.json"><pre className="overflow-x-auto whitespace-pre-wrap text-xs leading-relaxed text-muted">{`{\n${c.skills.map((g) => `  "${g.title}": [${g.items.map((i) => `"${i}"`).join(", ")}]`).join(",\n")}\n}`}</pre></Win></Reveal>
          </div>
        </section>

        <section id="projects" className="py-16">
          <Reveal><h2 className="mb-6 text-2xl font-bold"><span className="text-accent">$</span> ls ./projects</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <Tilt max={5} className="h-full rounded-xl">
                  <Win title={`${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/README.md`} cls="h-full">
                    <div className="text-xs text-accent2">[{p.tag}]</div>
                    <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{p.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-accent">{p.stack.map((s) => <span key={s}>#{s.replace(/\s+/g, "")}</span>)}</div>
                    {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-accent underline-offset-4 hover:underline">→ {t.open}</a>}
                  </Win>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">{`// ${t.projectsSoon}`}</p>
        </section>

        <section id="experience" className="py-16">
          <Reveal><h2 className="mb-6 text-2xl font-bold"><span className="text-accent">$</span> git log --career</h2></Reveal>
          <div className="space-y-4">
            {c.experience.map((e, i) => (
              <Reveal key={e.role + e.org}>
                <motion.div whileHover={{ x: 6 }} className="rounded-xl border border-line bg-card p-5 backdrop-blur">
                  <div className="text-xs text-accent2">commit {(0xa17c0de + i * 0x3f1b).toString(16)} · {e.period}</div>
                  <h3 className="mt-1 font-bold">{e.role} <span className="text-accent">@ {e.org}</span></h3>
                  <ul className="mt-2 space-y-1 text-xs text-muted">{e.points.map((p) => <li key={p}>+ {p}</li>)}</ul>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">{c.education.map((e) => <div key={e.title} className="rounded-xl border border-line bg-card p-4 text-xs"><b className="text-sm">{e.title}</b><div className="mt-1 text-muted">{e.school} · {e.period}</div></div>)}</div>
        </section>

        <section className="py-12"><div className="mx-auto max-w-3xl"><Reveal><Faq /></Reveal></div></section>

        <section id="contact" className="py-16">
          <Reveal><Win title="contact.sh"><p className="text-accent">$ ./contact.sh --lang {t.nav.contact.toLowerCase()}</p><h2 className="mt-3 text-3xl font-bold">{t.contactTitle}</h2><p className="mt-1 text-sm text-muted">{t.contactText}</p><ContactRows cls="mt-5 grid gap-x-8 sm:grid-cols-2" /><p className="mt-4 text-xs text-muted">{`// ${t.refs}`}</p></Win></Reveal>
        </section>
      </div>
      <Footer cls="relative z-10" />
    </div>
  );
}
