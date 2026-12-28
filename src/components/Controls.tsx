"use client";
import { Droplet, Globe, Moon, Search, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { themes, type Lang, type ThemeId } from "@/lib/data";
import { useApp } from "@/lib/store";
import { Dropdown } from "./Dropdown";

export function useThemeChange() {
  const { theme, setTheme } = useApp();
  return (th: ThemeId, e: React.MouseEvent | React.KeyboardEvent) => {
    if (th === theme) return;
    type VT = { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    const doc = document as unknown as VT;
    const apply = () => { document.documentElement.dataset.theme = th; setTheme(th); };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const x = "clientX" in e && e.clientX ? e.clientX : innerWidth - 80;
    const y = "clientY" in e && e.clientY ? e.clientY : 40;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = doc.startViewTransition(() => flushSync(apply));
    vt.ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
      ),
    );
  };
}

export function LangMenu({ up, full, align, btn }: { up?: boolean; full?: boolean; align?: "left" | "right"; btn?: "label" | "hint" | "icon" }) {
  const { lang, setLang, t } = useApp();
  return (
    <Dropdown<Lang>
      value={lang}
      label={t.language}
      icon={<Globe size={15} />}
      up={up}
      full={full}
      align={align}
      btn={btn}
      onChange={(v) => setLang(v)}
      options={[
        { value: "fr", label: "Français", hint: "FR" },
        { value: "en", label: "English", hint: "EN" },
      ]}
    />
  );
}

export function ThemeMenu({ up, full, align, btn }: { up?: boolean; full?: boolean; align?: "left" | "right"; btn?: "label" | "hint" | "icon" }) {
  const { theme, t } = useApp();
  const change = useThemeChange();
  const ic = { dark: <Moon size={15} />, light: <Sun size={15} />, blue: <Droplet size={15} /> };
  return (
    <Dropdown<ThemeId>
      value={theme}
      label={t.theme}
      up={up}
      full={full}
      align={align}
      btn={btn}
      onChange={change}
      options={themes.map((th) => ({ value: th, label: t[th], icon: ic[th] }))}
    />
  );
}

export function SearchButton({ full, icon }: { full?: boolean; icon?: boolean }) {
  const { setPalette, t } = useApp();
  return (
    <button
      onClick={() => setPalette(true)}
      aria-label={t.paletteHint}
      className={`group flex h-10 items-center gap-2 rounded-full border border-line bg-bg/70 px-3 text-sm text-muted backdrop-blur-xl transition hover:border-accent hover:text-fg ${full ? "w-full justify-between" : ""}`}
    >
      <span className="flex items-center gap-2"><Search size={15} className="text-accent" />{!icon && t.paletteHint}</span>
      {!icon && <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] sm:block">Ctrl K</kbd>}
    </button>
  );
}
