"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ClipboardList, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const KEY = "cs-enquiry";
export const ENQUIRY_EVENT = "cs-enquiry-change";

export function readEnquiry(): string[] {
  if (typeof window === "undefined") return [];
  try { const value = JSON.parse(window.sessionStorage.getItem(KEY) || "[]"); return Array.isArray(value) ? value.filter(item => typeof item === "string") : []; } catch { return []; }
}

export function writeEnquiry(items: string[]) {
  window.sessionStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT));
}

type Ctx = { items: string[]; toggle: (name: string) => void; has: (name: string) => boolean; clear: () => void };
const EnquiryContext = createContext<Ctx | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

export function useEnquiryItems() {
  const [items, setItems] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setItems(readEnquiry());
    sync();
    window.addEventListener(ENQUIRY_EVENT, sync);
    return () => window.removeEventListener(ENQUIRY_EVENT, sync);
  }, []);
  return items;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const items = useEnquiryItems();
  const toggle = useCallback((name: string) => { const current = readEnquiry(); writeEnquiry(current.includes(name) ? current.filter(item => item !== name) : [...current, name]); }, []);
  const has = useCallback((name: string) => items.includes(name), [items]);
  const clear = useCallback(() => writeEnquiry([]), []);
  const value = useMemo(() => ({ items, toggle, has, clear }), [items, toggle, has, clear]);
  return <EnquiryContext.Provider value={value}>{children}<EnquiryBar /></EnquiryContext.Provider>;
}

function EnquiryBar() {
  const { items, clear } = useEnquiry();
  return <AnimatePresence>{items.length > 0 && <motion.div role="region" aria-label="Your enquiry list" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ type: "spring", stiffness: 380, damping: 34 }} className="fixed inset-x-3 bottom-[144px] z-50 mx-auto max-w-2xl md:inset-x-24 md:bottom-5">
    <div className="flex items-center gap-3 rounded-2xl bg-brand-midnight p-2.5 pl-4 text-white shadow-[0_18px_50px_rgba(4,24,50,.35)] ring-1 ring-white/10">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-amber"><ClipboardList size={19} aria-hidden="true" /></span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold"><span className="tabular-nums">{items.length}</span> {items.length === 1 ? "item" : "items"} shortlisted</p>
        <p className="truncate text-xs text-white/60">{items.join(", ")}</p>
      </div>
      <button type="button" onClick={clear} aria-label="Clear shortlist" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white/60 transition hover:bg-white/10 hover:text-white"><X size={18} /></button>
      <Link href="/contact" data-quote className="btn-primary min-h-[44px] shrink-0 px-4 sm:px-5">Get quote <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </motion.div>}</AnimatePresence>;
}
