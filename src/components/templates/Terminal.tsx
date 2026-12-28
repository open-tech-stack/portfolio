"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { profile, templates, themes } from "@/lib/data";
import { openMail, waUrl } from "@/lib/contact";
import { Reveal, Tilt, Typewriter } from "../ui";
import { ContactRows, Faq, Footer, MailButton, Photo, useProjectFilter } from "../common";
import { Nav } from "../Nav";
import { ProjectThumb } from "../Mock";
import { ContactForm } from "../ContactForm";

const Scene = dynamic(() => import("../scenes").then((m) => m.TerminalScene), { ssr: false });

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

const CMDS = ["help", "about", "skills", "projects", "open", "exp", "contact", "mail", "whatsapp", "cv", "theme", "lang", "template", "goto", "whoami", "ls", "neofetch", "clear", "sudo"];

/** Interactive shell: navigation, theme/lang/template control, project opening, contact. */
function Shellbox() {
  const { c, lang, setLang, theme, setTheme, tpl, setProj, switchTemplate } = useApp();
  const [lines, setLines] = useState<{ k: "in" | "out" | "ok"; s: string }[]>([]);
  const [v, setV] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const fr = lang === "fr";

  const run = (raw: string) => {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    const k = (cmd || "").toLowerCase();
    const a = args.join(" ").toLowerCase();
    let out: string[] = [];
    let kind: "out" | "ok" = "out";
    switch (k) {
      case "": break;
      case "help": out = ["about · skills · projects · exp · contact · whoami · neofetch · ls", "open <n|nom>  → " + (fr ? "ouvrir un projet" : "open a project"), "theme <dark|light|blue> · lang <fr|en> · template <1-6|nom>", "goto <about|skills|projects|experience|contact>", "mail · whatsapp · cv [fr|en] · clear · sudo hire me", fr ? "Astuces : ↑/↓ historique, Tab autocomplétion" : "Tips: ↑/↓ history, Tab to complete"]; break;
      case "whoami": out = [`${profile.name} — ${c.role}`]; break;
      case "about": out = c.about; break;
      case "skills": out = c.skills.map((g) => `${g.title}: ${g.items.join(", ")}`); break;
      case "ls":
      case "projects": out = c.projects.map((p, i) => `${i + 1}. ${p.title} [${p.stack.slice(0, 3).join(", ")}]${p.live ? " ●live" : ""}`); out.push(fr ? "→ open <n> pour les détails" : "→ open <n> for details"); break;
      case "open": {
        const i = /^\d+$/.test(a) ? Number(a) - 1 : c.projects.findIndex((p) => p.title.toLowerCase().includes(a));
        if (a && c.projects[i]) { setProj(i); out = [`opening ${c.projects[i].title}…`]; kind = "ok"; } else out = [fr ? "projet introuvable — tapez projects" : "project not found — type projects"];
        break;
      }
      case "exp": out = c.experience.map((e) => `${e.period}  ${e.role} @ ${e.org}`); break;
      case "contact": out = [profile.email, ...profile.phones, profile.location, profile.github, profile.site]; break;
      case "mail": openMail(); out = [fr ? "ouverture de la messagerie (nouvel onglet)…" : "opening mail (new tab)…"]; kind = "ok"; break;
      case "whatsapp": window.open(waUrl(), "_blank", "noopener"); out = ["opening WhatsApp…"]; kind = "ok"; break;
      case "cv": { const l = a === "en" ? "en" : a === "fr" ? "fr" : lang; window.open(profile.cv[l], "_blank", "noopener"); out = [`download CV (${l.toUpperCase()})…`]; kind = "ok"; break; }
      case "theme": if ((themes as readonly string[]).includes(a)) { setTheme(a as typeof theme); out = [`theme → ${a}`]; kind = "ok"; } else out = [`theme <${themes.join("|")}> (current: ${theme})`]; break;
      case "lang": if (a === "fr" || a === "en") { setLang(a); out = [`lang → ${a}`]; kind = "ok"; } else out = ["lang <fr|en>"]; break;
      case "template": case "tpl": {
        const i = /^\d+$/.test(a) ? Number(a) - 1 : templates.findIndex((x) => x.id === a || x.name.toLowerCase() === a);
        if (templates[i]) { out = [`template → ${templates[i].name}`]; kind = "ok"; setTimeout(() => switchTemplate(templates[i].id), 350); } else out = templates.map((x, j) => `${j + 1}. ${x.name}${x.id === tpl ? " *" : ""}`);
        break;
      }
      case "goto": { const el = document.getElementById(a); if (el) { el.scrollIntoView({ behavior: "smooth" }); out = [`→ #${a}`]; kind = "ok"; } else out = ["about | skills | projects | experience | contact"]; break; }
      case "neofetch": out = [`${profile.name}@portfolio`, "-------------------------", `OS: Next.js 15 / React 19`, `Role: ${c.role}`, `Stack: ${c.skills[0]?.items.slice(0, 4).join(", ")}`, `Location: ${profile.location}`, `Theme: ${theme} · Lang: ${lang} · Template: ${tpl}`]; break;
      case "sudo": out = a.includes("hire") ? ["[sudo] permission granted 🎉", fr ? "Ouverture du formulaire de contact…" : "Opening contact form…"] : ["Permission denied"]; if (a.includes("hire")) { kind = "ok"; setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 500); } break;
      case "clear": setLines([]); return;
      default: out = [`command not found: ${k} — ${fr ? "tapez" : "type"} help`];
    }
    setLines((l) => [...l, { k: "in", s: raw }, ...out.map((s) => ({ k: kind, s }))]);
    if (raw.trim()) setHist((h) => [raw, ...h].slice(0, 30));
    setHi(-1);
  };
  useEffect(() => { box.current?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [lines]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); if (hist[n]) { setHi(n); setV(hist[n]); } }
    else if (e.key === "ArrowDown") { e.preventDefault(); const n = hi - 1; setHi(n); setV(n >= 0 ? hist[n] : ""); }
    else if (e.key === "Tab") { e.preventDefault(); const m = CMDS.filter((x) => x.startsWith(v.toLowerCase())); if (m.length === 1) setV(m[0] + " "); }
  };
  return (
    <div onClick={() => document.getElementById("shell-in")?.focus()}>
      <div ref={box} className="h-64 overflow-y-auto pr-2 text-sm leading-relaxed text-muted" aria-live="polite">
        <p className="text-accent">{fr ? "Bienvenue ! Essayez « help », « open 1 » ou « theme blue »." : "Welcome! Try “help”, “open 1” or “theme blue”."}</p>
        {lines.map((l, i) => l.k === "in" ? <p key={i} className="text-fg"><span className="text-accent">$</span> {l.s}</p> : <p key={i} className={l.k === "ok" ? "text-accent2" : ""}>{l.s}</p>)}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); run(v); setV(""); }} className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-sm">
        <span className="hidden text-accent sm:inline">nestor@portfolio:~$</span><span className="text-accent sm:hidden">$</span>
        <input id="shell-in" value={v} onChange={(e) => setV(e.target.value)} onKeyDown={onKey} aria-label="terminal" autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-base outline-none sm:text-sm" />
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        {["help", "projects", "open 1", "theme blue", "template 6", "cv", "mail", "sudo hire me"].map((k) => <button key={k} onClick={() => run(k)} className="rounded border border-line px-2 py-1 text-[11px] text-muted transition hover:border-accent hover:bg-accent/10 hover:text-accent active:scale-95">{k}</button>)}
      </div>
    </div>
  );
}

export default function Terminal() {
  const { c, t, setProj } = useApp();
  const { list, bar } = useProjectFilter();
  return (
    <div id="top" className="relative font-mono">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[.08] [background-image:linear-gradient(var(--accent)_1px,transparent_1px)] [background-size:100%_4px]" />
      <div className="pointer-events-none fixed inset-0 z-0 [background:radial-gradient(60%_50%_at_75%_30%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent)]" />
      <Nav variant="terminal" logo={<span className="font-bold text-accent">~/nestor<span className="caret">_</span></span>} />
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
              <MailButton className="rounded border border-line px-5 py-2.5 transition hover:border-accent hover:text-accent">{t.hire}</MailButton>
              <a href="#shell" className="rounded border border-line px-5 py-2.5 text-accent2 transition hover:border-accent2 hover:bg-accent2/10">&gt;_ shell</a>
            </div>
          </div>
          <div className="relative h-[380px] sm:h-[460px]">
            <Scene className="absolute inset-0" />
            <Photo className="absolute bottom-0 right-0 z-10 w-44 [filter:drop-shadow(0_0_18px_color-mix(in_srgb,var(--accent)_55%,transparent))] sm:w-56" />
            <div className="absolute left-0 top-2 text-[11px] text-muted"><div>lat 12.37 · lon -1.52</div><div className="text-accent">{profile.location}</div></div>
          </div>
        </section>

        <section id="about" className="grid gap-5 py-20 lg:grid-cols-[1.2fr_1fr]">
          <Reveal><Win title="about.md"><div className="space-y-3 text-sm leading-relaxed text-muted">{c.about.map((p) => <p key={p}><span className="text-accent">#</span> {p}</p>)}</div></Win></Reveal>
          <Reveal delay={0.1} id="shell"><Win title="~ / interactive shell"><Shellbox /></Win></Reveal>
          <Reveal className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:col-span-2">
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
          <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold"><span className="text-accent">$</span> ls ./projects</h2>
            {bar({ on: "bg-accent text-on", off: "border border-line text-muted hover:border-accent hover:text-accent" })}</Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map(({ p, i }, k) => (
              <Reveal key={p.slug} delay={(k % 3) * 0.06}>
                <Tilt max={5} onClick={() => setProj(i)} label={`${t.details}: ${p.title}`} className="h-full rounded-xl">
                  <Win title={`${p.slug}/README.md`} cls="h-full transition hover:border-accent">
                    <ProjectThumb p={p} />
                    <div className="mt-3 text-xs text-accent2">[{p.tag}]</div>
                    <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{p.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-accent">{p.stack.map((s) => <span key={s}>#{s.replace(/\s+/g, "")}</span>)}</div>
                    <span className="mt-3 inline-block text-xs text-accent">$ open {i + 1} →</span>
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
                <motion.div whileHover={{ x: 6 }} className="rounded-xl border border-line bg-card p-5 backdrop-blur transition hover:border-accent">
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
          <Reveal><Win title="contact.sh"><p className="text-accent">$ ./contact.sh</p><div className="mt-4 grid gap-8 md:grid-cols-2"><div><h2 className="text-3xl font-bold">{t.contactTitle}</h2><p className="mt-1 text-sm text-muted">{t.contactText}</p><ContactRows cls="mt-5" /><p className="mt-4 text-xs text-muted">{`// ${t.refs}`}</p></div><ContactForm /></div></Win></Reveal>
        </section>
      </div>
      <Footer cls="relative z-10" />
    </div>
  );
}
