"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const isComingSoon = (href: string) => ["/projects", "/turnkey", "/about", "/contact"].includes(href);

  return <>
    <header className="sticky top-0 z-50 border-b border-brand-midnight/[.07] bg-white/95 shadow-[0_4px_24px_rgba(8,35,69,.045)] backdrop-blur-xl">
      <nav aria-label="Main navigation" className="site-container flex h-[78px] items-center justify-between gap-4">
        <Link href="/" aria-label="Clear Span Events home" className="flex shrink-0 items-center gap-3">
          <span className="relative block h-[50px] w-[50px] shrink-0 sm:h-[54px] sm:w-[54px]"><Image src="/Favicon.png" alt="" fill sizes="54px" priority className="object-contain" /></span>
          <span className="hidden leading-none sm:flex sm:flex-col"><span className="font-display text-[19px] font-semibold tracking-[-.035em] text-brand-midnight">Clear Span</span><span className="mt-1.5 text-[8px] font-extrabold uppercase tracking-[.16em] text-brand-orange">German marquees · events</span></span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          {site.nav.map(item => {
            const active = isActive(item.href);
            const className = `group relative isolate inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${active ? "text-brand-orange" : "text-brand-midnight/70 hover:text-brand-orange"}`;
            const content = <>
              {active && <motion.span layoutId="active-nav-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-[#FFF4E9] ring-1 ring-brand-orange/10" />}
              {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-orange shadow-[0_0_0_3px_rgba(242,106,16,.12)]" />}
              <span>{item.label}</span>
              {!active && <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-brand-orange/70 transition-transform duration-300 group-hover:scale-x-100" />}
            </>;
            return isComingSoon(item.href)
              ? <span key={item.href} aria-disabled="true" className={`${className} cursor-default`}>{content}</span>
              : <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={className}>{content}</Link>;
          })}
        </div>

        <div className="hidden items-center gap-4 xl:flex">
          <span className="hidden text-right 2xl:block"><span className="block text-[9px] font-bold uppercase tracking-[.12em] text-slate-400">Planning an event?</span><span className="mt-0.5 block text-xs font-semibold text-brand-midnight">Let’s make it memorable</span></span>
          <span aria-disabled="true" className="inline-flex cursor-default items-center gap-2 rounded-full bg-brand-midnight px-5 py-3 text-sm font-bold text-white shadow-[0_7px_18px_rgba(8,35,69,.14)]">Get a Quote <ArrowUpRight size={15} /></span>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <span aria-disabled="true" className="cursor-default rounded-full bg-brand-orange px-4 py-2.5 text-xs font-bold text-white shadow-sm sm:px-5 sm:text-sm">Get a Quote</span>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-site-menu" aria-label={open ? "Close menu" : "Open menu"} className={`grid h-11 w-11 place-items-center rounded-full border transition ${open ? "border-brand-orange/20 bg-[#FFF4E9] text-brand-orange" : "border-brand-midnight/10 text-brand-midnight hover:bg-brand-warm"}`}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-orange/35 to-transparent" />
    </header>

    <AnimatePresence>{open && <>
      <motion.button type="button" aria-label="Close menu overlay" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] bg-brand-midnight/35 backdrop-blur-[2px] xl:hidden" />
      <motion.div id="mobile-site-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2, ease: "easeOut" }} className="fixed inset-x-0 top-[78px] z-[60] border-b border-brand-midnight/10 bg-white px-[5%] pb-6 pt-3 shadow-xl xl:hidden">
        <div className="mx-auto max-w-7xl divide-y divide-brand-midnight/[.07]">
          {site.nav.map((item, index) => {
            const active = isActive(item.href);
            const className = `my-1 flex items-center justify-between rounded-xl px-4 py-3.5 font-semibold transition-colors ${active ? "bg-[#FFF4E9] text-brand-orange" : "text-brand-midnight hover:bg-brand-warm"}`;
            const content = <>
                <span>{item.label}</span>{active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-orange shadow-[0_0_0_4px_rgba(242,106,16,.12)]" />}
            </>;
            return <motion.div key={item.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .035 * index }}>
              {isComingSoon(item.href)
                ? <span aria-disabled="true" className={`${className} cursor-default`}>{content}</span>
                : <Link href={item.href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)} className={className}>{content}</Link>}
            </motion.div>;
          })}
        </div>
        <span aria-disabled="true" className="mx-auto mt-4 flex max-w-7xl cursor-default items-center justify-center gap-2 rounded-full bg-brand-midnight px-6 py-3.5 font-bold text-white">Plan your event <ArrowUpRight size={16} /></span>
      </motion.div>
    </>}</AnimatePresence>
  </>;
}
