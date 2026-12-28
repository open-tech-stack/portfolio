"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { content, ui, templates, themes, type Lang, type TemplateId, type ThemeId } from "./data";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  tpl: TemplateId;
  setTpl: (t: TemplateId) => void;
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  c: (typeof content)["fr"];
  t: (typeof ui)["fr"];
  mounted: boolean;
  proj: number | null;
  setProj: (i: number | null) => void;
  palette: boolean;
  setPalette: (b: boolean) => void;
  /** Animated template switch (registered by <Shell/>). */
  switchTemplate: (t: TemplateId) => void;
  registerSwitch: (fn: (t: TemplateId) => void) => void;
};

const AppCtx = createContext<Ctx | null>(null);
const KEY = "ncp-prefs-v1";

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangS] = useState<Lang>("fr");
  const [tpl, setTplS] = useState<TemplateId>("terminal");
  const [theme, setThemeS] = useState<ThemeId>("dark");
  const [mounted, setMounted] = useState(false);
  const [proj, setProj] = useState<number | null>(null);
  const [palette, setPalette] = useState(false);
  const swRef = useRef<(t: TemplateId) => void>(() => {});
  const switchTemplate = useCallback((t: TemplateId) => swRef.current(t), []);
  const registerSwitch = useCallback((fn: (t: TemplateId) => void) => { swRef.current = fn; }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const p = raw ? JSON.parse(raw) : null;
      const q = new URLSearchParams(window.location.search);
      const nl = (q.get("lang") ?? p?.lang ?? (navigator.language?.startsWith("en") ? "en" : "fr")) as Lang;
      const nt = (q.get("t") ?? p?.tpl) as TemplateId | undefined;
      const nth = (q.get("theme") ?? p?.theme) as ThemeId | undefined;
      if (nl === "fr" || nl === "en") setLangS(nl);
      if (nt && templates.some((x) => x.id === nt)) setTplS(nt);
      if (nth && themes.includes(nth)) setThemeS(nth);
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    const r = document.documentElement;
    r.dataset.tpl = tpl;
    r.dataset.theme = theme;
    r.lang = lang;
    try {
      localStorage.setItem(KEY, JSON.stringify({ lang, tpl, theme }));
    } catch {}
  }, [lang, tpl, theme]);

  const setLang = useCallback((l: Lang) => setLangS(l), []);
  const setTpl = useCallback((t: TemplateId) => setTplS(t), []);
  const setTheme = useCallback((t: ThemeId) => setThemeS(t), []);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, tpl, setTpl, theme, setTheme, c: content[lang], t: ui[lang], mounted, proj, setProj, palette, setPalette, switchTemplate, registerSwitch }),
    [lang, tpl, theme, mounted, proj, palette, setLang, setTpl, setTheme, switchTemplate, registerSwitch],
  );
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error("AppProvider missing");
  return v;
}

/** Reads CSS custom properties (set per template/theme) so 3D scenes follow the palette. */
export function useCssColors() {
  const { tpl, theme } = useApp();
  const [cols, setCols] = useState({ accent: "#ff8a2b", accent2: "#ffc04d", bg: "#070b16", fg: "#ffffff" });
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const s = getComputedStyle(document.documentElement);
      const g = (n: string, d: string) => s.getPropertyValue(n).trim() || d;
      setCols({ accent: g("--accent", "#ff8a2b"), accent2: g("--accent2", "#ffc04d"), bg: g("--bg", "#070b16"), fg: g("--fg", "#fff") });
    });
    return () => cancelAnimationFrame(id);
  }, [tpl, theme]);
  return cols;
}
