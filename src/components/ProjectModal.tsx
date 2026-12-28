"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github, Lock, MessageCircle, Mail, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { openMail, waUrl } from "@/lib/contact";
import { BrowserFrame, ScreenView } from "./Mock";

export function ProjectModal() {
  const { c, t, proj, setProj } = useApp();
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const p = proj !== null ? c.projects[proj] : null;
  const n = p ? (p.screens.length || 3) : 0;

  useEffect(() => { setIdx(0); setDir(1); }, [proj]);
  useEffect(() => {
    if (!p) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [p]);

  const go = useCallback((d: number) => { setDir(d); setIdx((i) => (i + d + n) % n); }, [n]);
  const step = useCallback((d: number) => { if (proj !== null) setProj((proj + d + c.projects.length) % c.projects.length); }, [proj, c.projects.length, setProj]);

  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProj(null);
      if (e.key === "ArrowRight") e.shiftKey ? step(1) : go(1);
      if (e.key === "ArrowLeft") e.shiftKey ? step(-1) : go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [p, go, step, setProj]);

  const msg = p ? (t.discuss + " — " + p.title) : "";
  return (
    <AnimatePresence>
      {p && (
        <motion.div key="pm" className="fixed inset-0 z-[105] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setProj(null)} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={p.title}
            initial={{ y: 80, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 60, scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-line bg-bg text-fg shadow-2xl sm:rounded-3xl lg:flex-row"
          >
            <button onClick={() => setProj(null)} aria-label={t.close} className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur transition hover:bg-accent hover:text-on"><X size={18} /></button>

            {/* gallery */}
            <div className="relative flex min-w-0 flex-col justify-center gap-3 bg-gradient-to-br from-accent/15 via-card to-accent2/10 p-4 pt-14 sm:p-6 sm:pt-14 lg:w-[58%] lg:pt-6">
              <div className="relative">
                <AnimatePresence mode="wait" custom={dir} initial={false}>
                  <motion.div
                    key={idx} custom={dir}
                    initial={{ x: dir * 80, opacity: 0, scale: 0.97 }} animate={{ x: 0, opacity: 1, scale: 1 }} exit={{ x: dir * -80, opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
                    onDragEnd={(_, i) => { if (i.offset.x < -60) go(1); else if (i.offset.x > 60) go(-1); }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <BrowserFrame url={p.live ?? p.github ?? `${p.slug}.app`}><ScreenView p={p} i={idx} /></BrowserFrame>
                  </motion.div>
                </AnimatePresence>
                {n > 1 && (<>
                  <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-bg/80 backdrop-blur transition hover:bg-accent hover:text-on"><ChevronLeft size={20} /></button>
                  <button onClick={() => go(1)} aria-label="Next" className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-bg/80 backdrop-blur transition hover:bg-accent hover:text-on"><ChevronRight size={20} /></button>
                </>)}
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {Array.from({ length: n }, (_, i) => (
                    <button key={i} onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }} aria-label={`${t.screens} ${i + 1}`} className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${i === idx ? "border-accent" : "border-line opacity-60 hover:opacity-100"}`}><ScreenView p={p} i={i} /></button>
                  ))}
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">{idx + 1}/{n}</span>
              </div>
              {!p.screens.length && <p className="text-center text-[11px] text-muted">{t.illustrative}</p>}
            </div>

            {/* info */}
            <div className="flex min-w-0 flex-1 flex-col overflow-y-auto p-6 sm:p-8">
              <span className="w-fit rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-accent">{p.tag}</span>
              <h3 className="mt-3 font-grotesk text-3xl font-black leading-tight sm:text-4xl">{p.title}</h3>
              <p className="mt-3 text-sm font-medium text-fg/90">{p.desc}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.long}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px]">{s}</span>)}</div>
              <div className="mt-6 grid gap-2.5">
                {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-on transition hover:shadow-[0_10px_30px_-8px_var(--accent)]"><span className="flex items-center gap-2"><ExternalLink size={16} />{t.liveDemo}</span><ArrowRight size={16} className="transition group-hover:translate-x-1" /></a>}
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl border border-line bg-card px-5 py-3.5 text-sm font-semibold transition hover:border-accent"><span className="flex items-center gap-2"><Github size={16} />{t.sourceCode}</span><ArrowRight size={16} className="transition group-hover:translate-x-1" /></a>}
                {p.private && <div className="flex items-center gap-2 rounded-xl border border-dashed border-line px-5 py-3.5 text-sm text-muted"><Lock size={16} />{t.privateProject}</div>}
              </div>
              <div className="mt-6 rounded-2xl border border-line bg-card p-4">
                <div className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">{t.discuss}</div>
                <div className="grid grid-cols-2 gap-2">
                  <a href={waUrl(msg)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-[#25d366] py-2.5 text-sm font-bold text-[#04210f]"><MessageCircle size={15} />WhatsApp</a>
                  <button onClick={() => openMail(msg, msg)} className="flex items-center justify-center gap-2 rounded-lg border border-line py-2.5 text-sm font-bold transition hover:border-accent"><Mail size={15} />Email</button>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between pt-6 text-xs text-muted">
                <button onClick={() => step(-1)} className="flex items-center gap-1 transition hover:text-accent"><ArrowLeft size={14} />{c.projects[(proj! - 1 + c.projects.length) % c.projects.length].title}</button>
                <button onClick={() => step(1)} className="flex items-center gap-1 text-right transition hover:text-accent">{c.projects[(proj! + 1) % c.projects.length].title}<ArrowRight size={14} /></button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
