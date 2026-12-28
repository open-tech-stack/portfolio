"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, FileDown, Github, Globe, Languages, LayoutGrid, Mail, MessageCircle, Palette, Rocket, Search, User, Layers, CornerDownLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { profile, templates, themes } from "@/lib/data";
import { openMail, waUrl } from "@/lib/contact";
import { useApp } from "@/lib/store";
import { useThemeChange } from "./Controls";

type Cmd = { id: string; group: string; label: string; hint?: string; icon: ReactNode; run: (e?: React.MouseEvent | React.KeyboardEvent) => void };

export function CommandPalette() {
  const { palette, setPalette, t, c, lang, setLang, tpl, switchTemplate, setProj } = useApp();
  const changeTheme = useThemeChange();
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(!palette); }
      else if (e.key === "/" && !(e.target as HTMLElement)?.closest?.("input,textarea,select,[contenteditable]")) { e.preventDefault(); setPalette(true); }
      else if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [palette, setPalette]);
  useEffect(() => { if (palette) { setQ(""); setHi(0); setTimeout(() => input.current?.focus(), 50); } }, [palette]);

  const go = (id: string) => { setPalette(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 120); };
  const cmds = useMemo<Cmd[]>(() => {
    const nav = [["about", User], ["skills", Layers], ["projects", Rocket], ["experience", Briefcase], ["contact", Mail]] as const;
    return [
      ...nav.map(([id, I]) => ({ id: "nav-" + id, group: t.groupNav, label: t.nav[id], icon: <I size={16} />, run: () => go(id) })),
      ...c.projects.map((p, i) => ({ id: "p-" + p.slug, group: t.groupProjects, label: p.title, hint: p.tag, icon: <Rocket size={16} />, run: () => { setPalette(false); setProj(i); } })),
      ...templates.map((x, i) => ({ id: "t-" + x.id, group: t.groupTemplates, label: `${x.name}`, hint: x.id === tpl ? "●" : `0${i + 1}`, icon: <LayoutGrid size={16} />, run: () => { setPalette(false); switchTemplate(x.id); } })),
      ...themes.map((th) => ({ id: "th-" + th, group: t.groupSettings, label: `${t.theme}: ${t[th]}`, icon: <Palette size={16} />, run: (e?: React.MouseEvent | React.KeyboardEvent) => { setPalette(false); changeTheme(th, e ?? ({} as React.MouseEvent)); } })),
      { id: "l-fr", group: t.groupSettings, label: `${t.language}: Français`, hint: lang === "fr" ? "●" : "", icon: <Languages size={16} />, run: () => { setLang("fr"); setPalette(false); } },
      { id: "l-en", group: t.groupSettings, label: `${t.language}: English`, hint: lang === "en" ? "●" : "", icon: <Languages size={16} />, run: () => { setLang("en"); setPalette(false); } },
      { id: "cv-fr", group: t.groupActions, label: t.cvFr, icon: <FileDown size={16} />, run: () => { window.open(profile.cv.fr, "_blank"); setPalette(false); } },
      { id: "cv-en", group: t.groupActions, label: t.cvEn, icon: <FileDown size={16} />, run: () => { window.open(profile.cv.en, "_blank"); setPalette(false); } },
      { id: "mail", group: t.groupActions, label: `Email — ${profile.email}`, icon: <Mail size={16} />, run: () => { openMail(); setPalette(false); } },
      { id: "wa", group: t.groupActions, label: `WhatsApp — ${profile.phones[0]}`, icon: <MessageCircle size={16} />, run: () => { window.open(waUrl(), "_blank"); setPalette(false); } },
      { id: "gh", group: t.groupActions, label: "GitHub", icon: <Github size={16} />, run: () => { window.open(profile.github, "_blank"); setPalette(false); } },
      { id: "site", group: t.groupActions, label: "opennumeric.com", icon: <Globe size={16} />, run: () => { window.open(profile.site, "_blank"); setPalette(false); } },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, c, lang, tpl]);

  const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const res = cmds.filter((x) => !q || norm(x.label + " " + x.group + " " + (x.hint ?? "")).includes(norm(q)));
  useEffect(() => setHi(0), [q]);
  useEffect(() => { list.current?.querySelector<HTMLElement>(`[data-i="${hi}"]`)?.scrollIntoView({ block: "nearest" }); }, [hi]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(res.length - 1, h + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
    if (e.key === "Enter" && res[hi]) { e.preventDefault(); res[hi].run(e); }
  };
  let last = "";
  return (
    <AnimatePresence>
      {palette && (
        <motion.div className="fixed inset-0 z-[130] flex items-start justify-center p-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/55 backdrop-blur-md" onClick={() => setPalette(false)} />
          <motion.div initial={{ y: -24, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: -16, scale: 0.97, opacity: 0 }} transition={{ type: "spring", stiffness: 380, damping: 30 }} className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-bg text-fg shadow-2xl" role="dialog" aria-modal="true" aria-label={t.paletteHint}>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={18} className="text-accent" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder={t.palette} aria-label={t.palette} className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted" />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">Esc</kbd>
            </div>
            <div ref={list} className="max-h-[50vh] overflow-y-auto p-2">
              {res.length === 0 && <p className="p-6 text-center text-sm text-muted">{t.noResult}</p>}
              {res.map((x, i) => {
                const head = x.group !== last;
                last = x.group;
                return (
                  <div key={x.id}>
                    {head && <div className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-[.2em] text-muted">{x.group}</div>}
                    <button data-i={i} onMouseEnter={() => setHi(i)} onClick={(e) => x.run(e)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${hi === i ? "bg-accent text-on" : ""}`}>
                      <span className={hi === i ? "" : "text-accent"}>{x.icon}</span>
                      <span className="flex-1 truncate">{x.label}</span>
                      {x.hint && <span className="text-xs opacity-70">{x.hint}</span>}
                      {hi === i && <CornerDownLeft size={14} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
