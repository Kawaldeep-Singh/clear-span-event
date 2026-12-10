"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { CalendarDays, CircleCheck, MapPin, MessageCircle, Phone, Tent, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { telHref, whatsappHref } from "@/lib/settings";
import QuoteForm from "./QuoteForm";
import { QuoteContext } from "./quoteContext";
import type { QuoteSummary } from "./quoteContext";
import { useSiteSettings } from "./SiteSettingsContext";

type View = { kind: "form" } | { kind: "thanks"; summary: QuoteSummary } | null;

const formatDate = (value?: string) => value ? new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

function whatsappLink(number: string, summary: QuoteSummary) {
  const dates = [formatDate(summary.startDate), formatDate(summary.endDate)].filter(Boolean).join(" – ");
  const lines = [
    "Hello Clear Span Events, I'd like a quote.",
    `Name: ${summary.name}`,
    `Phone: ${summary.phone}`,
    `Event: ${summary.eventType}`,
    `City: ${summary.city}`,
    `Dates: ${dates}`,
    summary.structureSize && `Structure: ${summary.structureSize}`,
    summary.guests && `Guests: ${summary.guests}`,
    summary.addOns.length > 0 && `Add-ons: ${summary.addOns.join(", ")}`,
    summary.shortlist && `Shortlist: ${summary.shortlist}`,
    summary.message && `Note: ${summary.message}`
  ].filter(Boolean);
  return whatsappHref(number, lines.join("\n"));
}

/** Traps Tab focus inside the dialog, closes on Escape, and returns focus to the opener on close. */
function useDialogBehaviour(active: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!active) return;
    opener.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    const focusTimer = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 60);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([type=hidden]), select, textarea")).filter(el => el.tabIndex >= 0 && el.getClientRects().length > 0);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previous;
      lenis?.start();
      opener.current?.focus?.();
    };
  }, [active, onClose, lenis]);

  return panel;
}

function Shell({ label, onClose, wide, children }: { label: string; onClose: () => void; wide?: boolean; children: ReactNode }) {
  const reduce = useReducedMotion();
  const panel = useDialogBehaviour(true, onClose);
  return <motion.div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
    <button type="button" tabIndex={-1} aria-label="Close" onClick={onClose} className="absolute inset-0 cursor-default bg-[#041832]/70 backdrop-blur-[3px]" />
    <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: .98 }} transition={{ type: "spring", stiffness: 380, damping: 34 }}
      className={`relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-[0_30px_90px_rgba(4,24,50,.45)] sm:max-h-[90vh] sm:rounded-[1.75rem] ${wide ? "sm:max-w-3xl" : "sm:max-w-lg"}`}>
      <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-white/40 sm:hidden" />
      {children}
    </motion.div>
  </motion.div>;
}

function CloseButton({ onClose, light }: { onClose: () => void; light?: boolean }) {
  return <button type="button" onClick={onClose} aria-label="Close" className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition duration-300 hover:rotate-90 ${light ? "bg-white/10 text-white hover:bg-white/20" : "bg-brand-warm text-brand-midnight hover:bg-brand-midnight hover:text-white"}`}><X size={19} aria-hidden="true" /></button>;
}

function FormDialog({ onClose }: { onClose: () => void }) {
  return <Shell label="Get a quote" onClose={onClose} wide>
    <header className="relative isolate flex shrink-0 items-start justify-between gap-4 overflow-hidden bg-brand-midnight px-5 pb-5 pt-6 text-white sm:px-8 sm:py-6">
      <div aria-hidden="true" className="absolute -right-16 -top-20 -z-10 h-48 w-48 rounded-full border-[24px] border-brand-orange/15" />
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[.18em] text-brand-amber">Get a quote</p>
        <h2 className="mt-1.5 font-display text-2xl font-medium leading-tight tracking-[-.02em] sm:text-[1.9rem]">Tell us about <span className="italic text-brand-amber">your event.</span></h2>
        <p className="mt-1.5 text-sm text-white/65">A few details and our team will come back with options.</p>
      </div>
      <CloseButton onClose={onClose} light />
    </header>
    <div className="overflow-y-auto overscroll-contain px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
      <QuoteForm compact />
    </div>
  </Shell>;
}

const burst = Array.from({ length: 10 }, (_, i) => ({ angle: (i / 10) * Math.PI * 2, color: ["#F26A10", "#FFC20E", "#0B4A8F", "#20bd5a"][i % 4] }));

function ThanksDialog({ summary, onClose, onAnother }: { summary: QuoteSummary; onClose: () => void; onAnother: () => void }) {
  const reduce = useReducedMotion();
  const settings = useSiteSettings();
  const first = summary.name.trim().split(/\s+/)[0] || "there";
  const dates = [formatDate(summary.startDate), formatDate(summary.endDate)].filter(Boolean).join(" – ");
  const steps = ["Our team reviews your brief", "We call you to confirm site & dates", "You receive structure options & a quote"];

  return <Shell label="Enquiry received" onClose={onClose}>
    <div className="absolute right-4 top-4 z-10"><CloseButton onClose={onClose} /></div>
    <div className="overflow-y-auto overscroll-contain px-6 pb-7 pt-10 text-center sm:px-9 sm:pb-9">
      <div className="relative mx-auto grid h-20 w-20 place-items-center">
        {!reduce && burst.map((dot, i) => <motion.span key={i} aria-hidden="true" className="absolute h-2 w-2 rounded-full" style={{ background: dot.color }}
          initial={{ x: 0, y: 0, opacity: 0, scale: .4 }} animate={{ x: Math.cos(dot.angle) * 58, y: Math.sin(dot.angle) * 58, opacity: [0, 1, 0], scale: [.4, 1, .6] }} transition={{ duration: 1.1, delay: .35, ease: "easeOut" }} />)}
        <motion.span aria-hidden="true" className="absolute inset-0 rounded-full bg-green-100" initial={{ scale: reduce ? 1 : .4, opacity: reduce ? 1 : 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} />
        <svg viewBox="0 0 52 52" className="relative h-12 w-12" aria-hidden="true">
          <motion.circle cx="26" cy="26" r="23" fill="#16a34a" initial={{ scale: reduce ? 1 : 0 }} animate={{ scale: 1 }} style={{ transformBox: "fill-box", transformOrigin: "center" }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: .1 }} />
          <motion.path d="M15 27l7 7 15-16" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={33} initial={{ strokeDashoffset: reduce ? 0 : 33 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: .45, delay: .35, ease: "easeOut" }} />
        </svg>
      </div>

      <p className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.18em] text-brand-orange"><CircleCheck size={13} aria-hidden="true" /> Enquiry received</p>
      <h2 className="mt-2 font-display text-[1.9rem] font-medium leading-tight tracking-[-.02em] text-brand-midnight">Thank you, <span className="italic text-brand-orange">{first}!</span></h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-600">We’ve received your enquiry. Here’s what you shared:</p>

      <dl className="mt-5 grid gap-2 rounded-2xl bg-brand-warm p-4 text-left text-sm ring-1 ring-brand-midnight/[.06]">
        <div className="flex items-center gap-3"><dt className="sr-only">Event</dt><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand-orange"><Tent size={15} aria-hidden="true" /></span><dd className="font-semibold text-brand-midnight">{summary.eventType}{summary.structureSize ? <span className="font-normal text-slate-500"> · {summary.structureSize}</span> : null}</dd></div>
        <div className="flex items-center gap-3"><dt className="sr-only">City</dt><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand-orange"><MapPin size={15} aria-hidden="true" /></span><dd className="text-brand-midnight">{summary.city}{summary.guests ? <span className="text-slate-500"> · {summary.guests} guests</span> : null}</dd></div>
        <div className="flex items-center gap-3"><dt className="sr-only">Dates</dt><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-brand-orange"><CalendarDays size={15} aria-hidden="true" /></span><dd className="text-brand-midnight tabular-nums">{dates}</dd></div>
      </dl>

      <ol className="mt-6 space-y-3 text-left">
        {steps.map((step, i) => <motion.li key={step} className="flex items-center gap-3 text-sm text-slate-700" initial={{ opacity: reduce ? 1 : 0, x: reduce ? 0 : -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .55 + i * .1 }}>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-midnight text-xs font-bold text-white tabular-nums">{i + 1}</span>{step}
        </motion.li>)}
      </ol>

      <div className="mt-7 rounded-2xl border border-dashed border-brand-orange/40 bg-[#FFF8F1] p-4">
        <p className="text-sm font-semibold text-brand-midnight">Want a faster reply?</p>
        <p className="mt-0.5 text-xs leading-5 text-slate-600">Send this brief on WhatsApp or call us directly.</p>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <a href={whatsappLink(settings.whatsapp, summary)} target="_blank" rel="noreferrer" data-autofocus className="btn min-h-[46px] bg-[#20bd5a] px-4 text-white hover:-translate-y-0.5 hover:bg-[#159e48]"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
          <a href={telHref(settings.phones[0].phone)} className="btn min-h-[46px] bg-brand-midnight px-4 text-white hover:-translate-y-0.5 hover:bg-brand-navy"><Phone size={16} aria-hidden="true" /> Call us</a>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-5 text-sm font-semibold">
        <button type="button" onClick={onClose} className="min-h-[44px] text-brand-midnight transition-colors hover:text-brand-orange">Done</button>
        <span aria-hidden="true" className="h-4 w-px bg-brand-midnight/15" />
        <button type="button" onClick={onAnother} className="min-h-[44px] text-slate-500 transition-colors hover:text-brand-orange">Send another enquiry</button>
      </div>
    </div>
  </Shell>;
}

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>(null);
  const openQuote = useCallback(() => setView({ kind: "form" }), []);
  const showThanks = useCallback((summary: QuoteSummary) => setView({ kind: "thanks", summary }), []);
  const close = useCallback(() => setView(null), []);

  // Any element marked data-quote (e.g. "Get a quote" links) opens the form instead of navigating.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const trigger = (event.target as Element | null)?.closest?.("[data-quote]");
      if (!trigger) return;
      event.preventDefault();
      setView({ kind: "form" });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return <QuoteContext.Provider value={{ openQuote, showThanks }}>
    {children}
    <AnimatePresence mode="wait">
      {view?.kind === "form" && <FormDialog key="form" onClose={close} />}
      {view?.kind === "thanks" && <ThanksDialog key="thanks" summary={view.summary} onClose={close} onAnother={openQuote} />}
    </AnimatePresence>
  </QuoteContext.Provider>;
}
