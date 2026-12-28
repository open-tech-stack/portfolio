"use client";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Briefcase, Layers, Mail, Rocket, User, X, Menu as MenuIcon, FileDown } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useApp } from "@/lib/store";
import { profile } from "@/lib/data";
import { waUrl } from "@/lib/contact";
import { LangMenu, SearchButton, ThemeMenu } from "./Controls";
import { useScrollSpy } from "./ui";

export type NavVariant = "aurora" | "glass" | "neon" | "bento" | "terminal" | "soft";
const ids = ["about", "skills", "projects", "experience", "contact"] as const;
const icons = { about: User, skills: Layers, projects: Rocket, experience: Briefcase, contact: Mail };

const wrap: Record<NavVariant, string> = {
  aurora: "fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl",
  glass: "fixed left-3 right-3 top-3 z-40 mx-auto max-w-5xl rounded-full border border-line bg-card px-2 backdrop-blur-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.12)] lg:mr-64",
  neon: "fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-bg/90 to-transparent backdrop-blur-sm",
  bento: "fixed inset-x-0 top-0 z-40 bg-bg/80 backdrop-blur-xl border-b border-line",
  terminal: "fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur",
  soft: "fixed left-3 right-3 top-3 z-40 mx-auto max-w-3xl rounded-full border border-line bg-card px-3 backdrop-blur-2xl shadow-lg lg:mr-64",
};
const inner: Record<NavVariant, string> = {
  aurora: "mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:pr-64",
  glass: "flex h-14 items-center justify-between px-3",
  neon: "mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:pr-64",
  bento: "mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:pr-64",
  terminal: "mx-auto flex h-14 max-w-6xl items-center justify-between px-5 font-mono text-sm lg:pr-64",
  soft: "flex h-14 items-center justify-between px-2",
};

function Item({ id, label, active, v, hover, setHover, onGo }: { id: (typeof ids)[number]; label: string; active: boolean; v: NavVariant; hover: string | null; setHover: (s: string | null) => void; onGo: () => void }) {
  const I = icons[id];
  const isHover = hover === id;
  const base = "relative flex items-center gap-2 whitespace-nowrap px-4 py-2 text-sm font-medium outline-none transition-colors";
  let cls = base;
  let content: ReactNode = label;
  let deco: ReactNode = null;
  if (v === "aurora") {
    cls += active ? " text-fg" : " text-muted hover:text-fg";
    content = (<><I size={15} className={`transition ${isHover ? "-translate-y-0.5 rotate-[-8deg] text-accent" : ""} ${active ? "text-accent" : ""}`} />{label}</>);
    deco = (<>
      {isHover && !active && <motion.span layoutId="aur-hover" className="absolute inset-0 -z-10 rounded-lg bg-card ring-1 ring-line" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
      {active && <motion.span layoutId="aur-active" className="absolute inset-x-2 -bottom-[17px] h-[3px] rounded-full bg-gradient-to-r from-accent to-accent2 shadow-[0_0_14px_var(--accent)]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
      {active && <span className="absolute inset-0 -z-10 rounded-lg bg-accent/10" />}
    </>);
  } else if (v === "glass") {
    cls += active ? " text-on" : " text-muted hover:text-fg";
    deco = (<>
      {active && <motion.span layoutId="gl-active" className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_0_30px_-4px_var(--accent)]" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
      {isHover && !active && <motion.span layoutId="gl-hover" className="absolute inset-0 -z-10 rounded-full border border-accent/50 bg-accent/10" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
    </>);
    content = (<><I size={15} />{label}</>);
  } else if (v === "neon") {
    cls += active ? " text-accent2" : " text-muted hover:text-fg";
    content = <span className={`transition-all duration-300 ${isHover ? "tracking-[.08em]" : ""} ${isHover || active ? "[text-shadow:0_0_16px_currentColor]" : ""}`}>{label}</span>;
    deco = (<>
      {(active || isHover) && <motion.span layoutId={active ? "ne-active" : "ne-hover"} className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full ${active ? "bg-gradient-to-r from-accent to-accent2 shadow-[0_0_14px_var(--accent2)]" : "bg-fg/30"}`} transition={{ type: "spring", stiffness: 450, damping: 34 }} />}
    </>);
  } else if (v === "bento") {
    cls = "relative overflow-hidden rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-wider outline-none transition-colors " + (active ? "border-accent bg-accent text-on" : "border-line text-fg hover:border-accent");
    content = (
      <span className="relative block h-5 overflow-hidden">
        <span className={`block transition-transform duration-300 ${isHover ? "-translate-y-5" : ""}`}>{label}</span>
        <span className={`absolute left-0 top-5 block transition-transform duration-300 ${isHover ? "-translate-y-5" : ""} ${active ? "" : "text-accent"}`}>{label}</span>
      </span>
    );
  } else if (v === "terminal") {
    cls += active ? " text-accent" : " text-muted hover:text-accent";
    content = (<><span className="text-accent">{active ? ">" : isHover ? "$" : "./"}</span>{label.toLowerCase()}{(active || isHover) && <span className="caret -ml-1 text-accent">_</span>}</>);
    deco = active ? <motion.span layoutId="te-active" className="absolute inset-0 -z-10 rounded border border-accent/50 bg-accent/10" transition={{ type: "spring", stiffness: 450, damping: 34 }} /> : null;
  } else {
    cls += active ? " text-on" : " text-muted hover:text-fg";
    content = (<><I size={15} className={isHover ? "scale-125 transition" : "transition"} />{label}</>);
    deco = (<>
      {active && <motion.span layoutId="so-active" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent to-accent2 shadow-[0_6px_20px_-6px_var(--accent)]" transition={{ type: "spring", stiffness: 420, damping: 30 }} />}
      {isHover && !active && <motion.span layoutId="so-hover" className="absolute inset-0 -z-10 rounded-full bg-accent/12" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
    </>);
  }
  return (
    <li>
      <a href={`#${id}`} onClick={onGo} onMouseEnter={() => setHover(id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(id)} onBlur={() => setHover(null)} aria-current={active ? "true" : undefined} className={cls + (v === "glass" || v === "soft" || v === "aurora" || v === "terminal" ? " isolate" : "")}>
        {deco}
        {content}
      </a>
    </li>
  );
}

export function Nav({ variant, logo }: { variant: NavVariant; logo: ReactNode }) {
  const { t, lang, setPalette } = useApp();
  const active = useScrollSpy([...ids]);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const labels = t.nav;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [open]);

  return (
    <header className={wrap[variant]}>
      <div className={inner[variant]}>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="shrink-0">{logo}</a>
        <LayoutGroup id={`nav-${variant}`}>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className={`flex items-center ${variant === "bento" ? "gap-2" : "gap-1"}`}>
              {ids.map((id) => (
                <Item key={id} id={id} label={labels[id]} active={active === id} v={variant} hover={hover} setHover={setHover} onGo={() => {}} />
              ))}
            </ul>
          </nav>
        </LayoutGroup>
        <button onClick={() => setOpen(true)} aria-label={t.menu} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-fg transition hover:border-accent hover:text-accent lg:hidden">
          <MenuIcon size={20} />
        </button>
      </div>

      {typeof document !== "undefined" && createPortal(<AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[100] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-bg/80 backdrop-blur-2xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ clipPath: "circle(0px at calc(100% - 40px) 40px)" }}
              animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
              exit={{ clipPath: "circle(0px at calc(100% - 40px) 40px)" }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 flex flex-col overflow-y-auto bg-bg px-6 pb-8 pt-5"
              role="dialog"
              aria-modal="true"
              aria-label={t.menu}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[.3em] text-accent">{profile.name}</span>
                <button onClick={() => setOpen(false)} aria-label={t.close} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card"><X size={20} /></button>
              </div>
              <ul className="mt-8 space-y-1">
                {ids.map((id, i) => {
                  const I = icons[id];
                  const on = active === id;
                  return (
                    <motion.li key={id} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, type: "spring", stiffness: 260, damping: 24 }}>
                      <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={on ? "true" : undefined} className={`flex items-center gap-4 rounded-2xl border px-5 py-4 text-2xl font-extrabold transition active:scale-[.98] ${on ? "border-accent bg-accent text-on" : "border-transparent hover:border-line hover:bg-card"}`}>
                        <I size={22} className={on ? "" : "text-accent"} />
                        {labels[id]}
                        <span className="ml-auto font-mono text-xs opacity-60">0{i + 1}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-8 grid gap-3">
                <div className="grid grid-cols-2 gap-3"><LangMenu full up /><ThemeMenu full up align="left" /></div>
                <SearchButton full />
                <div className="grid grid-cols-2 gap-3">
                  <a href={profile.cv[lang]} download className="flex items-center justify-center gap-2 rounded-xl border border-line bg-card py-3 text-sm font-bold"><FileDown size={16} className="text-accent" />CV</a>
                  <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25d366] py-3 text-sm font-bold text-[#04210f]">WhatsApp</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
      <span className="hidden" onClick={() => setPalette(true)} />
    </header>
  );
}
