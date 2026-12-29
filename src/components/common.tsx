"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Github, Globe, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/data";
import { useApp } from "@/lib/store";
import { openMail, telUrl, mailtoUrl } from "@/lib/contact";

/** Bust portrait set inside a shape so it never looks cropped. Size the frame with className (width + aspect). */
export function Photo({ className = "", alt, shape = "arch" }: { className?: string; alt?: string; shape?: "arch" | "round" | "soft" }) {
  const sh = shape === "arch" ? "rounded-t-[999px] rounded-b-[2rem]" : shape === "round" ? "rounded-full" : "rounded-[2rem]";
  return (
    <span className={`relative block aspect-[4/5] overflow-hidden border border-accent/50 shadow-[0_0_60px_-12px_var(--accent)] ${sh} ${className}`}>
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,color-mix(in_srgb,var(--accent)_55%,transparent),transparent),linear-gradient(180deg,color-mix(in_srgb,var(--accent)_28%,var(--bg)),color-mix(in_srgb,var(--accent2)_30%,var(--bg)))]" />
      <span aria-hidden className="absolute inset-0 opacity-25 [background-image:radial-gradient(var(--fg)_1px,transparent_1px)] [background-size:14px_14px]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={profile.cutout} alt={alt ?? profile.name} width={1157} height={1359} className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2" draggable={false} />
    </span>
  );
}

export function Faq({ cls = "" }: { cls?: string }) {
  const { c } = useApp();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`space-y-3 ${cls}`}>
      {c.faq.map((f, i) => (
        <div key={f.q} className="overflow-hidden rounded-2xl border border-line bg-card">
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold sm:text-base">
            {f.q}
            <motion.span animate={{ rotate: open === i ? 180 : 0 }} className="text-accent">
              <ChevronDown size={18} />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function ContactRows({ cls = "" }: { cls?: string }) {
  const { t } = useApp();
  const chip = "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-card text-accent transition group-hover:bg-accent group-hover:text-on";
  const lbl = "block text-[11px] uppercase tracking-widest text-muted";
  const val = "block truncate text-sm font-medium";
  return (
    <ul className={`space-y-3 ${cls}`}>
      <li>
        <a href={mailtoUrl()} onClick={(e) => { if (!matchMedia("(pointer: coarse)").matches) { e.preventDefault(); openMail(); } }} className="group flex items-center gap-3">
          <span className={chip}><Mail size={17} /></span>
          <span className="min-w-0"><span className={lbl}>{t.email}</span><span className={val}>{profile.email}</span></span>
        </a>
      </li>
      {profile.phones.map((ph) => (
        <li key={ph}>
          <a href={telUrl(ph)} className="group flex items-center gap-3">
            <span className={chip}><Phone size={17} /></span>
            <span className="min-w-0"><span className={lbl}>{t.phone}</span><span className={val}>{ph}</span></span>
          </a>
        </li>
      ))}
      <li className="flex items-center gap-3">
        <span className={chip.replace("group-hover:bg-accent group-hover:text-on", "")}><MapPin size={17} /></span>
        <span className="min-w-0"><span className={lbl}>{t.location}</span><span className={val}>{profile.location}</span></span>
      </li>
      {[[Github, "GitHub", "open-tech-stack", profile.github], [Globe, "Open Numeric", "opennumeric.com", profile.site]].map(([I, l, v, h]) => {
        const Ic = I as typeof Mail;
        return (
          <li key={l as string}>
            <a href={h as string} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
              <span className={chip}><Ic size={17} /></span>
              <span className="min-w-0"><span className={lbl}>{l as string}</span><span className={val}>{v as string}</span></span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function MailButton({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <a href={mailtoUrl()} onClick={(e) => { if (!matchMedia("(pointer: coarse)").matches) { e.preventDefault(); openMail(); } }} className={className}>{children}</a>
  );
}

/** Project filter chips. Returns [list (with original index), bar]. */
export function useProjectFilter() {
  const { c, t } = useApp();
  const [f, setF] = useState("all");
  const tags = Array.from(new Set(c.projects.map((p) => p.tag)));
  const list = c.projects.map((p, i) => ({ p, i })).filter(({ p }) => f === "all" || p.tag === f);
  const bar = (cls: { wrap?: string; on: string; off: string }) => (
    <div className={`flex flex-wrap gap-2 ${cls.wrap ?? ""}`} role="tablist">
      {[["all", t.all], ...tags.map((x) => [x, x])].map(([v, l]) => (
        <button key={v} role="tab" aria-selected={f === v} onClick={() => setF(v)} className={`rounded-full px-4 py-1.5 text-xs font-bold transition active:scale-95 ${f === v ? cls.on : cls.off}`}>{l}</button>
      ))}
    </div>
  );
  return { list, bar, filter: f };
}

export function Footer({ cls = "" }: { cls?: string }) {
  const { t } = useApp();
  return (
    <footer className={`border-t border-line px-6 py-8 pb-28 text-center text-xs text-muted ${cls}`}>
      © {new Date().getFullYear()} {profile.name} · {t.rights} · {t.madeWith}
    </footer>
  );
}

export const mailto = `mailto:${profile.email}`;
