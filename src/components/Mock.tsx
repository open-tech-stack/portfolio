"use client";
import { Eye } from "lucide-react";
import type { Project } from "@/lib/data";
import { useApp } from "@/lib/store";

function seed(s: string) {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (n: number) => Math.round((((Math.sin(h + n * 12.9898) * 43758.5453) % 1 + 1) % 1) * 1000) / 1000;
}

/** Illustrative UI mockup (SVG, themed with CSS vars). kind: 0 dashboard, 1 list/cards, 2 form. */
export function MockScreen({ p, kind, className = "" }: { p: Project; kind: number; className?: string }) {
  const r = seed(p.slug + kind);
  const bars = Array.from({ length: 9 }, (_, i) => 30 + r(i) * 90);
  const line = Array.from({ length: 8 }, (_, i) => `${330 + i * 40},${150 - r(i + 20) * 70}`).join(" ");
  const f = "var(--accent)";
  const f2 = "var(--accent2)";
  return (
    <svg viewBox="0 0 640 360" className={`h-full w-full ${className}`} role="img" aria-label={`${p.title} — mockup ${kind + 1}`} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill="var(--bg)" />
      <rect width="640" height="360" fill={f} opacity=".05" />
      <rect x="0" y="0" width="640" height="34" fill="var(--card)" />
      <rect x="0" y="33" width="640" height="1" fill="var(--line)" />
      <circle cx="18" cy="17" r="6" fill={f} /><rect x="32" y="12" width="70" height="10" rx="5" fill="var(--fg)" opacity=".55" />
      <rect x="520" y="9" width="24" height="16" rx="8" fill="var(--line)" /><rect x="552" y="9" width="70" height="16" rx="8" fill={f} />
      {kind === 0 && (
        <g>
          <rect x="0" y="34" width="110" height="326" fill="var(--card)" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="16" y={58 + i * 34} width={i === 0 ? 78 : 60 + r(i) * 18} height="12" rx="6" fill={i === 0 ? f : "var(--fg)"} opacity={i === 0 ? 1 : 0.22} />)}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={130 + i * 166} y="52" width="150" height="70" rx="12" fill="var(--card)" stroke="var(--line)" />
              <rect x={144 + i * 166} y="66" width="50" height="8" rx="4" fill="var(--fg)" opacity=".3" />
              <rect x={144 + i * 166} y="86" width={60 + r(i + 4) * 50} height="20" rx="6" fill={i % 2 ? f2 : f} />
            </g>
          ))}
          <rect x="130" y="138" width="190" height="200" rx="12" fill="var(--card)" stroke="var(--line)" />
          {bars.map((b, i) => <rect key={i} x={146 + i * 19} y={320 - b} width="12" height={b} rx="3" fill={i % 3 === 0 ? f2 : f} opacity=".9" />)}
          <rect x="332" y="138" width="298" height="200" rx="12" fill="var(--card)" stroke="var(--line)" />
          <polyline points={line} fill="none" stroke={f} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" transform="translate(-10 70)" />
          <polyline points={line} fill="none" stroke={f2} strokeWidth="2" opacity=".6" transform="translate(-10 100)" />
          {[0, 1, 2].map((i) => <rect key={i} x="348" y={290 + i * 14 - 12} width={120 + r(i + 9) * 120} height="6" rx="3" fill="var(--fg)" opacity=".18" />)}
        </g>
      )}
      {kind === 1 && (
        <g>
          <rect x="24" y="52" width="180" height="14" rx="7" fill="var(--fg)" opacity=".55" />
          <rect x="24" y="74" width="300" height="8" rx="4" fill="var(--fg)" opacity=".2" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 24 + (i % 3) * 202;
            const y = 100 + Math.floor(i / 3) * 124;
            return (
              <g key={i}>
                <rect x={x} y={y} width="190" height="112" rx="12" fill="var(--card)" stroke="var(--line)" />
                <rect x={x + 10} y={y + 10} width="170" height="52" rx="8" fill={i % 2 ? f2 : f} opacity={0.35 + r(i) * 0.4} />
                <circle cx={x + 30} cy={y + 36} r="12" fill={i % 2 ? f2 : f} />
                <rect x={x + 10} y={y + 72} width={80 + r(i + 3) * 60} height="8" rx="4" fill="var(--fg)" opacity=".5" />
                <rect x={x + 10} y={y + 88} width={110 + r(i + 7) * 50} height="6" rx="3" fill="var(--fg)" opacity=".2" />
              </g>
            );
          })}
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x="60" y="60" width="240" height="270" rx="18" fill="var(--card)" stroke="var(--line)" />
          <rect x="84" y="86" width="120" height="14" rx="7" fill="var(--fg)" opacity=".6" />
          {[0, 1, 2].map((i) => <rect key={i} x="84" y={120 + i * 50} width="192" height="34" rx="9" fill="var(--bg)" stroke="var(--line)" />)}
          <rect x="84" y="276" width="192" height="36" rx="18" fill={f} />
          <circle cx="470" cy="170" r="110" fill={f} opacity=".15" />
          <circle cx="470" cy="170" r="74" fill={f2} opacity=".25" />
          <circle cx="470" cy="170" r="38" fill={f} />
          <rect x="360" y="300" width="220" height="8" rx="4" fill="var(--fg)" opacity=".25" /><rect x="390" y="316" width="160" height="6" rx="3" fill="var(--fg)" opacity=".15" />
        </g>
      )}
    </svg>
  );
}

export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-card shadow-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-bg/70 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" /><span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-card px-3 py-0.5 text-center text-[10px] text-muted">{url}</span>
      </div>
      <div className="aspect-[16/9] w-full">{children}</div>
    </div>
  );
}

export function ScreenView({ p, i }: { p: Project; i: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (p.screens[i]) return <img src={p.screens[i]} alt={`${p.title} — ${i + 1}`} className="h-full w-full object-cover object-top" loading="lazy" draggable={false} />;
  return <MockScreen p={p} kind={i % 3} />;
}

/** Card thumbnail: first screen + hover overlay. */
export function ProjectThumb({ p, className = "" }: { p: Project; className?: string }) {
  const { t } = useApp();
  return (
    <div className={`group/thumb relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line ${className}`}>
      <div className="h-full w-full origin-top transition duration-700 ease-out group-hover/thumb:scale-[1.07]"><ScreenView p={p} i={0} /></div>
      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-bg/90 via-bg/10 to-transparent p-3 opacity-0 transition duration-300 group-hover/thumb:opacity-100 [@media(hover:none)]:opacity-100">
        <span className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-on"><Eye size={13} />{t.details}</span>
        <span className="rounded-full bg-bg/70 px-2 py-0.5 text-[10px] text-muted backdrop-blur">{p.screens.length || 3} {p.screens.length ? "" : "·"} UI</span>
      </div>
    </div>
  );
}
