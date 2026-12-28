"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Github, Globe, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/data";
import { useApp } from "@/lib/store";

export function Photo({ className = "", alt }: { className?: string; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={profile.photo} alt={alt ?? profile.name} width={720} height={720} className={className} draggable={false} />;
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
  const rows = [
    { i: Mail, l: t.email, v: profile.email, h: `mailto:${profile.email}` },
    { i: MapPin, l: t.location, v: profile.location, h: undefined },
    { i: Github, l: "GitHub", v: "open-tech-stack", h: profile.github },
    { i: Globe, l: "Open Numeric", v: "opennumeric.com", h: profile.site },
  ];
  return (
    <ul className={`space-y-3 ${cls}`}>
      {rows.map(({ i: I, l, v, h }) => (
        <li key={l}>
          <a {...(h ? { href: h, target: h.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : {})} className="group flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-card text-accent transition group-hover:bg-accent group-hover:text-on">
              <I size={17} />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] uppercase tracking-widest text-muted">{l}</span>
              <span className="block truncate text-sm font-medium">{v}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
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
