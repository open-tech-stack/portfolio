"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export type Opt<T extends string> = { value: T; label: string; icon?: ReactNode; hint?: string };

export function Dropdown<T extends string>({
  value, options, onChange, label, icon, align = "right", compact = false, up = false, className = "", full = false, btn = "label",
}: {
  value: T;
  options: Opt<T>[];
  onChange: (v: T, e: React.MouseEvent | React.KeyboardEvent) => void;
  label: string;
  icon?: ReactNode;
  align?: "left" | "right";
  compact?: boolean;
  up?: boolean;
  className?: string;
  full?: boolean;
  btn?: "label" | "hint" | "icon";
}) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const cur = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setHi(Math.max(0, options.findIndex((o) => o.value === value)));
      setOpen(true);
    } else if (open) {
      if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => (h + 1) % options.length); }
      if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => (h - 1 + options.length) % options.length); }
      if (e.key === "Enter") { e.preventDefault(); onChange(options[hi].value, e); setOpen(false); }
    }
  };

  return (
    <div ref={ref} className={`relative ${full ? "w-full" : ""} ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => { setHi(Math.max(0, options.findIndex((o) => o.value === value))); setOpen((o) => !o); }}
        onKeyDown={onKey}
        className={`group flex items-center gap-2 rounded-full border border-line bg-bg/70 text-sm font-semibold backdrop-blur-xl transition hover:border-accent hover:shadow-[0_0_24px_-6px_var(--accent)] ${compact || btn !== "label" ? "h-10 px-3" : "h-10 px-4"} ${full ? "w-full justify-between" : ""}`}
      >
        <span className="flex items-center gap-2 text-accent">{icon ?? cur.icon}</span>
        {btn !== "icon" && <span className="text-fg">{btn === "hint" ? cur.hint ?? cur.label : cur.label}</span>}
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-muted"><ChevronDown size={14} /></motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={id}
            role="listbox"
            initial={{ opacity: 0, y: up ? 8 : -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: up ? 8 : -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className={`absolute z-[90] min-w-[11rem] overflow-hidden rounded-2xl border border-line bg-bg/95 p-1.5 shadow-2xl backdrop-blur-2xl ${up ? "bottom-full mb-2" : "top-full mt-2"} ${align === "right" ? "right-0" : "left-0"} ${full ? "w-full" : ""}`}
          >
            {options.map((o, i) => (
              <li key={o.value} role="option" aria-selected={o.value === value}>
                <button
                  type="button"
                  onMouseEnter={() => setHi(i)}
                  onClick={(e) => { onChange(o.value, e); setOpen(false); }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${hi === i ? "bg-accent/15 text-fg" : "text-muted"} ${o.value === value ? "font-bold" : ""}`}
                >
                  <span className="text-accent">{o.icon}</span>
                  <span className="flex-1">{o.label}</span>
                  {o.hint && <span className="text-[11px] text-muted">{o.hint}</span>}
                  {o.value === value && <Check size={14} className="text-accent" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
