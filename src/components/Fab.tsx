"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileDown, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { waUrl } from "@/lib/contact";
import { useApp } from "@/lib/store";

export function Fab() {
  const { lang, t } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const d = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", d);
    document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", d); document.removeEventListener("keydown", k); };
  }, [open]);
  const items = [
    { l: t.cvFr, h: profile.cv.fr, fn: "Nestor-COMPAORE-CV-FR.pdf", flag: "FR", cur: lang === "fr" },
    { l: t.cvEn, h: profile.cv.en, fn: "Nestor-COMPAORE-CV-EN.pdf", flag: "EN", cur: lang === "en" },
  ];
  return (
    <div ref={ref} className="fixed bottom-[88px] right-3 z-[75] flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.92 }} transition={{ type: "spring", stiffness: 380, damping: 28 }} className="w-60 overflow-hidden rounded-2xl border border-line bg-bg/95 p-1.5 shadow-2xl backdrop-blur-2xl">
            <div className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-widest text-muted">{t.cvDownload}</div>
            {items.map((i) => (
              <a key={i.flag} href={i.h} download={i.fn} onClick={() => setOpen(false)} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition hover:bg-accent hover:text-on ${i.cur ? "bg-accent/12 font-bold" : ""}`}>
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 font-mono text-xs font-black text-accent group-hover:bg-on/15 group-hover:text-on">{i.flag}</span>
                <span className="flex-1">{i.l}</span>
                <Download size={16} className="transition group-hover:translate-y-0.5" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a href={waUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" whileHover={{ scale: 1.12, rotate: -6 }} whileTap={{ scale: 0.92 }} className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-[#04210f] shadow-[0_10px_30px_-6px_#25d366]">
        <MessageCircle size={22} />
      </motion.a>
      <motion.button onClick={() => setOpen((o) => !o)} aria-label={t.cvDownload} aria-expanded={open} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }} className="relative grid h-14 w-14 place-items-center rounded-full bg-accent text-on shadow-[0_12px_34px_-6px_var(--accent)]">
        <span className="absolute inset-0 rounded-full bg-accent [animation:pulse-ring_2.4s_infinite]" />
        <motion.span animate={{ y: open ? 0 : [0, 3, 0] }} transition={{ duration: 1.6, repeat: open ? 0 : Infinity }} className="relative"><FileDown size={24} /></motion.span>
      </motion.button>
    </div>
  );
}
