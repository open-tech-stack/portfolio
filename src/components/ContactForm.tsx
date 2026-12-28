"use client";
import { Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { openMail, waUrl } from "@/lib/contact";
import { Dropdown } from "./Dropdown";

export function ContactForm({ cls = "", inputCls = "" }: { cls?: string; inputCls?: string }) {
  const { t } = useApp();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [sub, setSub] = useState(0);
  const subject = t.subjects[sub];
  const text = `${subject}\n\n${msg}${name ? `\n\n— ${name}` : ""}`;
  const base = inputCls || "w-full rounded-xl border border-line bg-bg/50 px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-accent focus:shadow-[0_0_24px_-8px_var(--accent)]";
  return (
    <form onSubmit={(e) => e.preventDefault()} className={`space-y-3 ${cls}`}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourName} aria-label={t.yourName} className={base} />
      <Dropdown full up value={String(sub)} label={t.subject} onChange={(v) => setSub(+v)} align="left" options={t.subjects.map((s, i) => ({ value: String(i), label: s }))} className="[&>button]:!h-12 [&>button]:!rounded-xl" />
      <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder={t.yourMsg} aria-label={t.yourMsg} className={`${base} resize-none`} />
      <div className="grid gap-2 sm:grid-cols-2">
        <a href={waUrl(text)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25d366] py-3 text-sm font-bold text-[#04210f] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_#25d366]"><MessageCircle size={16} />{t.sendWa}</a>
        <button type="button" onClick={() => openMail(subject, text)} className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-bold text-on transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_var(--accent)]"><Mail size={16} />{t.sendMail}</button>
      </div>
    </form>
  );
}
