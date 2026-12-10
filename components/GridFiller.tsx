"use client";
import { ArrowRight, MessageCircle, MessageSquarePlus, PackageSearch } from "lucide-react";
import Link from "next/link";
import { whatsappHref } from "@/lib/settings";
import { useSiteSettings } from "./SiteSettingsContext";

/** Dark project-style card: "your event could be next". */
export function ProjectFillerCard() {
  return <div className="relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[1.4rem] bg-brand-midnight p-6 text-white md:p-7">
    <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-orange/25 blur-3xl" />
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.09)_1px,transparent_1px)] [background-size:18px_18px]" />
    <div className="relative">
      <span className="text-[11px] font-bold uppercase tracking-[.14em] text-brand-amber">Your project</span>
      <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight">Your event could be next.</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-white/70">Share the date, city and guest count—we’ll plan the structure around it.</p>
      <Link href="/contact" data-quote className="btn-primary group mt-5 min-h-[44px] px-5">Get a quote <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
    </div>
  </div>;
}

/** Catalogue card: "can't find what you need?" */
export function CatalogueFillerCard() {
  const { whatsapp } = useSiteSettings();
  return <div className="flex h-full w-full flex-col items-center justify-center rounded-[1.25rem] border-2 border-dashed border-brand-midnight/15 bg-brand-warm/60 p-7 text-center">
    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-orange shadow-sm"><PackageSearch size={24} aria-hidden="true" /></span>
    <h3 className="mt-4 font-display text-xl font-semibold text-brand-midnight">Can’t find what you need?</h3>
    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">We source more pieces on request. Tell us what you’re planning and we’ll put it together.</p>
    <div className="mt-5 flex flex-wrap justify-center gap-2">
      <Link href="/contact" data-quote className="btn-primary min-h-[42px] px-5 text-sm">Ask for a quote</Link>
      <a href={whatsappHref(whatsapp, "Hi, I'm looking for an item that isn't in your catalogue.")} target="_blank" rel="noreferrer" className="btn-outline min-h-[42px] px-4 text-sm"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
    </div>
  </div>;
}

/** Small service card for the turnkey list: "something else?" */
export function ServiceFillerCard() {
  return <Link href="/contact" data-quote className="group flex h-full w-full gap-4 rounded-2xl border border-brand-orange/25 bg-gradient-to-br from-brand-orange/[.08] to-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-card">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-orange text-white shadow-sm transition duration-300 group-hover:-rotate-6 group-hover:scale-110"><MessageSquarePlus size={20} aria-hidden="true" /></span>
    <div>
      <h3 className="font-semibold text-brand-midnight">Need something else?</h3>
      <p className="mt-1.5 text-xs leading-5 text-slate-600">Tell us the plan—we’ll coordinate every piece of the build.</p>
      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-orange">Get a quote <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></span>
    </div>
  </Link>;
}
