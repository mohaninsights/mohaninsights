import { doc, setDoc } from "firebase/firestore/lite";
import { publicDb, sanitizeDocId } from "./firebase";
import type { ContactChannel, ContactEvent } from "../admin/types";

const recentClicks = new Map<string, number>();
const DEDUPE_MS = 1500;

function detectDevice(): ContactEvent["device"] {
  if (typeof window === "undefined") return "Desktop";
  const w = window.innerWidth;
  if (w < 768) return "Mobile";
  if (w < 1024) return "Tablet";
  return "Desktop";
}

function getScreenSize(): string {
  if (typeof window === "undefined") return "Unknown";
  return `${window.innerWidth}x${window.innerHeight}`;
}

function getReferrer(): string {
  if (typeof document === "undefined" || !document.referrer) return "Direct";
  try {
    const parsed = new URL(document.referrer);
    if (parsed.origin === window.location.origin) return "Internal Navigation";
    return `${parsed.hostname}${parsed.pathname}`.slice(0, 300);
  } catch {
    return document.referrer.slice(0, 300) || "Direct";
  }
}

function inferChannelFromHref(href: string): { channel: ContactChannel; target: string } | null {
  const clean = href.trim();
  if (/^tel:/i.test(clean)) {
    return { channel: "Call", target: clean.replace(/^tel:/i, "").trim().slice(0, 300) || "Phone" };
  }
  if (/^mailto:/i.test(clean)) {
    return {
      channel: "Email",
      target: clean.replace(/^mailto:/i, "").split("?")[0].trim().slice(0, 300) || "Email",
    };
  }
  if (/wa\.me\/|api\.whatsapp\.com/i.test(clean)) {
    const numMatch = clean.match(/wa\.me\/(\d+)/i) || clean.match(/phone=(\d+)/i);
    return {
      channel: "WhatsApp",
      target: numMatch ? `+${numMatch[1]}` : clean.slice(0, 300),
    };
  }
  return null;
}

function inferButtonLabel(el: HTMLElement): string {
  const explicit = el.getAttribute("data-track-label");
  if (explicit?.trim()) return explicit.trim().slice(0, 200);

  const aria = el.getAttribute("aria-label");
  const text = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
  const base = (text || aria || "Direct Link").slice(0, 120);

  const inFooter = Boolean(el.closest("footer"));
  const inHeader = Boolean(el.closest("header"));
  if (inFooter) return `Footer · ${base}`.slice(0, 200);
  if (inHeader) return `Header · ${base}`.slice(0, 200);
  return base.slice(0, 200);
}

export function trackContactEvent(
  channel: ContactChannel,
  target: string,
  buttonLabel: string
): void {
  if (typeof window === "undefined") return;
  const key = `${channel}:${target}:${window.location.pathname}`;
  const now = Date.now();
  const last = recentClicks.get(key) ?? 0;
  if (now - last < DEDUPE_MS) return;
  recentClicks.set(key, now);

  const id = sanitizeDocId(`ce-${now}-${Math.random().toString(36).slice(2, 7)}`);
  const payload: ContactEvent = {
    id,
    channel,
    target: target.slice(0, 300) || channel,
    pagePath: (window.location.pathname || "/").slice(0, 200),
    buttonLabel: buttonLabel.slice(0, 200) || channel,
    device: detectDevice(),
    screenSize: getScreenSize().slice(0, 40),
    referrer: getReferrer().slice(0, 300),
    createdAt: new Date().toISOString(),
  };

  void setDoc(doc(publicDb, "contactEvents", id), payload).catch(() => {
    // Non-blocking: never interrupt the visitor's call, WhatsApp, or email action
  });
}

export function initGlobalContactTracking(): () => void {
  if (typeof document === "undefined") return () => {};

  const handleClick = (event: MouseEvent) => {
    const rawTarget = event.target as HTMLElement | null;
    if (!rawTarget) return;
    const anchor = rawTarget.closest("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    const match = inferChannelFromHref(href);
    if (!match) return;
    const label = inferButtonLabel(anchor);
    trackContactEvent(match.channel, match.target, label);
  };

  document.addEventListener("click", handleClick, { capture: true });
  return () => {
    document.removeEventListener("click", handleClick, { capture: true });
  };
}
