"use client";
import { motion, useMotionValue, useSpring, useTransform, useInView, animate, type HTMLMotionProps } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { Canvas } from "@react-three/fiber";
import { useCssColors } from "@/lib/store";

export function Reveal({ children, delay = 0, y = 32, className = "", ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** 3D tilt following the pointer + spotlight position variables (.spot). */
export function Tilt({ children, className = "", max = 10, style, onClick, label }: { children: ReactNode; className?: string; max?: number; style?: React.CSSProperties; onClick?: () => void; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ry.set((x - 0.5) * max * 2);
    rx.set(-(y - 0.5) * max * 2);
    el.style.setProperty("--px", `${x * 100}%`);
    el.style.setProperty("--py", `${y * 100}%`);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, transformStyle: "preserve-3d", ...style }}
      className={`spot ${onClick ? "cursor-pointer" : ""} ${className}`}
      {...(onClick ? { onClick, role: "button", tabIndex: 0, "aria-label": label, onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onClick()) } : {})}
    >
      {children}
    </motion.div>
  );
}

/** Element attracted by the cursor. */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {to >= 1000 ? v : v}
      {suffix}
    </span>
  );
}

/** Rotating typewriter. */
export function Typewriter({ words, className = "" }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    setI(0);
    setTxt("");
    setDel(false);
  }, [words]);
  useEffect(() => {
    const w = words[i % words.length] ?? "";
    const t = setTimeout(
      () => {
        if (!del) {
          setTxt(w.slice(0, txt.length + 1));
          if (txt.length + 1 === w.length) setTimeout(() => setDel(true), 1300);
        } else {
          setTxt(w.slice(0, txt.length - 1));
          if (txt.length - 1 === 0) {
            setDel(false);
            setI((n) => n + 1);
          }
        }
      },
      del ? 35 : 75,
    );
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return (
    <span className={className}>
      {txt}
      <span className="caret ml-0.5 inline-block w-[2px] translate-y-[2px] bg-current" style={{ height: "1em" }} />
    </span>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee gap-10">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {s}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Splits a string into animated letters (hover-reactive). */
export function SplitText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={`whitespace-nowrap ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i + ch}
          aria-hidden
          initial={{ y: "110%", rotate: 8, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: delay + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -8, scale: 1.12, transition: { duration: 0.18 } }}
          className="inline-block"
          style={{ whiteSpace: "pre" }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Wrapper for R3F canvases: pointer events go through the window so overlays do not block them. */
export function SceneCanvas({ children, className = "", camera = [0, 0, 6] as [number, number, number], fov = 45 }: { children: ReactNode; className?: string; camera?: [number, number, number]; fov?: number }) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: camera, fov }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        {children}
      </Canvas>
    </div>
  );
}

export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const top = () => window.scrollY < 240 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => window.removeEventListener("scroll", top);
  }, []);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (en) => {
        en.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function ScrollProgress() {
  const x = useMotionValue(0);
  const s = useSpring(x, { stiffness: 120, damping: 24 });
  useEffect(() => {
    const f = () => x.set(window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [x]);
  const w = useTransform(s, (v) => `${v * 100}%`);
  return <motion.div style={{ width: w }} className="fixed left-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-accent to-accent2" />;
}

export function useCols() {
  return useCssColors();
}
