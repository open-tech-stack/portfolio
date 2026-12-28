"use client";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { templates, type TemplateId } from "@/lib/data";
import { useApp } from "@/lib/store";
import { LangMenu, SearchButton, ThemeMenu } from "./Controls";
import { Fab } from "./Fab";
import { CommandPalette } from "./CommandPalette";
import { ProjectModal } from "./ProjectModal";

type Ov = { to: TemplateId; x: number; y: number; n: number } | null;

function Cube() {
  return (
    <div className="relative h-5 w-5" style={{ perspective: 80 }}>
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateX: 360, rotateY: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        {[
          "rotateY(0deg) translateZ(10px)",
          "rotateY(90deg) translateZ(10px)",
          "rotateY(180deg) translateZ(10px)",
          "rotateY(-90deg) translateZ(10px)",
          "rotateX(90deg) translateZ(10px)",
          "rotateX(-90deg) translateZ(10px)",
        ].map((t) => (
          <span key={t} className="absolute inset-0 rounded-[3px] border border-accent bg-accent/20" style={{ transform: t }} />
        ))}
      </motion.div>
    </div>
  );
}

function CursorFX() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.4 });
  const [big, setBig] = useState(false);
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
    const mv = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
      setBig(!!(e.target as HTMLElement)?.closest?.("a,button,[role=button],input,textarea,summary"));
    };
    window.addEventListener("pointermove", mv, { passive: true });
    return () => window.removeEventListener("pointermove", mv);
  }, [x, y]);
  if (!fine) return null;
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-[5]"
        style={{ background: "radial-gradient(520px circle at var(--mx) var(--my), color-mix(in srgb, var(--accent) 11%, transparent), transparent 65%)" }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[120] rounded-full border border-white mix-blend-difference"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: big ? 56 : 28, height: big ? 56 : 28, backgroundColor: big ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const { tpl, setTpl, lang, t, mounted, registerSwitch } = useApp();
  const [ov, setOv] = useState<Ov>(null);
  const [menu, setMenu] = useState(false);
  const busy = useRef(false);
  const btn = useRef<HTMLButtonElement>(null);
  const idx = templates.findIndex((x) => x.id === tpl);

  const go = useCallback(
    (to: TemplateId) => {
      if (busy.current || to === tpl) return;
      busy.current = true;
      setMenu(false);
      const r = btn.current?.getBoundingClientRect();
      const n = templates.findIndex((x) => x.id === to) + 1;
      setOv({ to, x: r ? r.left + r.width / 2 : innerWidth / 2, y: r ? r.top + r.height / 2 : innerHeight - 40, n });
      setTimeout(() => {
        setTpl(to);
        window.scrollTo(0, 0);
      }, 900);
      setTimeout(() => {
        setOv(null);
        busy.current = false;
      }, 2000);
    },
    [tpl, setTpl],
  );
  const step = useCallback((d: number) => go(templates[(idx + d + templates.length) % templates.length].id), [idx, go]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (!e.shiftKey || (e.target as HTMLElement)?.closest?.("input,textarea")) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [step]);

  useEffect(() => { registerSwitch(go); }, [go, registerSwitch]);

  const cur = templates[idx];
  const target = ov ? templates.find((x) => x.id === ov.to)! : null;

  return (
    <div className="overflow-x-clip" style={{ opacity: mounted ? 1 : 0, transition: "opacity .5s" }}>
      <CursorFX />

      {/* language + theme + search toolbar (desktop). On mobile these live in the menu sheet. */}
      <div className="fixed right-5 top-3 z-[70] hidden items-center gap-2 lg:flex">
        <SearchButton icon />
        <LangMenu btn="hint" />
        <ThemeMenu btn="icon" />
      </div>
      <Fab />
      <CommandPalette />
      <ProjectModal />

      {/* template switcher */}
      <div className="fixed bottom-4 left-1/2 z-[80] -translate-x-1/2">
        <AnimatePresence>
          {menu && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="absolute bottom-[68px] left-1/2 w-[min(92vw,560px)] -translate-x-1/2 rounded-3xl border border-line bg-bg/85 p-3 shadow-2xl backdrop-blur-2xl"
            >
              <div className="mb-2 flex items-center justify-between px-2 text-xs font-semibold uppercase tracking-widest text-muted">
                {t.chooseTemplate}
                <button onClick={() => setMenu(false)} aria-label="Close" className="rounded-full p-1 hover:bg-card">
                  <X size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {templates.map((x, i) => (
                  <motion.button
                    key={x.id}
                    whileHover={{ y: -4, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => go(x.id)}
                    className={`group relative overflow-hidden rounded-2xl border p-3 text-left ${x.id === tpl ? "border-accent" : "border-line"}`}
                  >
                    <div className="mb-2 h-14 rounded-xl" style={{ background: `radial-gradient(circle at 70% 30%, ${x.swatch[1]}, transparent 60%), ${x.swatch[0]}` }} />
                    <div className="text-[10px] font-semibold tracking-widest text-muted">0{i + 1}</div>
                    <div className="text-sm font-bold">{x.name}</div>
                    <div className="text-[11px] text-muted">{x.tag[lang]}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="glow-border flex items-center gap-1 rounded-full border border-line bg-bg/80 p-1.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,.6)] backdrop-blur-2xl">
          <button onClick={() => step(-1)} aria-label={t.prev} className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-card hover:text-fg">
            <ChevronLeft size={18} />
          </button>
          <motion.button
            ref={btn}
            onClick={() => step(1)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            aria-label={`${t.next} — ${cur.name}`}
            className="relative flex h-11 min-w-[132px] items-center gap-2 overflow-hidden rounded-full bg-accent px-3 text-on sm:min-w-[168px] sm:gap-3 sm:px-4"
          >
            <span className="relative grid h-6 w-6 place-items-center rounded-md bg-on/15">
              <Cube />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="text-[9px] font-bold uppercase tracking-[.2em] opacity-70">
                {t.template} 0{idx + 1}/0{templates.length}
              </span>
              <span className="relative mt-1 h-4 overflow-hidden text-sm font-extrabold">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={cur.id} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} className="block">
                    {cur.name}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <ChevronRight size={16} className="ml-auto" />
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent [animation:shine_3s_ease-in-out_infinite]" />
          </motion.button>
                    <button onClick={() => setMenu((m) => !m)} aria-label={t.chooseTemplate} aria-expanded={menu} className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-card hover:text-fg">
            <LayoutGrid size={17} />
          </button>
        </div>
      </div>

      {/* cinematic transition */}
      <AnimatePresence>
        {ov && target && (
          <motion.div key={ov.n + ov.to} className="pointer-events-auto fixed inset-0 z-[110]" exit={{ opacity: 0, filter: "blur(18px)", scale: 1.06 }} transition={{ duration: 0.7 }}>
            <motion.div
              className="absolute inset-0"
              style={{ background: target.swatch[1] }}
              initial={{ clipPath: `circle(0px at ${ov.x}px ${ov.y}px)` }}
              animate={{ clipPath: `circle(170vmax at ${ov.x}px ${ov.y}px)` }}
              transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="absolute inset-0"
              style={{ background: target.swatch[0] }}
              initial={{ clipPath: `circle(0px at ${ov.x}px ${ov.y}px)` }}
              animate={{ clipPath: `circle(170vmax at ${ov.x}px ${ov.y}px)` }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.76, 0, 0.24, 1] }}
            />
            <div className="absolute inset-0 grid place-items-center overflow-hidden">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="text-center">
                <div className="overflow-hidden">
                  <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="font-mono text-sm font-bold tracking-[.4em]" style={{ color: target.swatch[1] }}>
                    {t.template.toUpperCase()} 0{ov.n}
                  </motion.div>
                </div>
                <div className="overflow-hidden">
                  <motion.div initial={{ y: "110%", rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="font-grotesk text-[clamp(3.5rem,14vw,10rem)] font-black leading-none tracking-tight text-white">
                    {target.name}
                  </motion.div>
                </div>
                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.7 }} className="mx-auto mt-4 h-[3px] w-40 origin-left" style={{ background: target.swatch[1] }} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={tpl}
        initial={{ opacity: 0, scale: 0.985, filter: "blur(14px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
