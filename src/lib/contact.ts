import { profile } from "./data";

export const waUrl = (text = "") => `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telUrl = (p: string) => `tel:${p.replace(/\s+/g, "")}`;
export const mailtoUrl = (subject = "", body = "") =>
  `mailto:${profile.email}?${new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20")}`;
export const gmailUrl = (subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Opens an email compose window in a NEW TAB on desktop (Gmail), native mail app on touch devices. */
export function openMail(subject = "", body = "") {
  if (typeof window === "undefined") return;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch) window.location.href = mailtoUrl(subject, body);
  else window.open(gmailUrl(subject, body), "_blank", "noopener,noreferrer");
}
