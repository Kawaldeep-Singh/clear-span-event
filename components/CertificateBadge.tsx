"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, X } from "lucide-react";

export default function CertificateBadge() {
  const [open,setOpen] = useState(false);
  return <>
    <button type="button" onClick={()=>setOpen(true)} className="group flex items-center gap-4 rounded-2xl border border-brand-midnight/10 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-card"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-warm text-brand-orange transition duration-300 group-hover:-rotate-12 group-hover:bg-brand-orange group-hover:text-white"><BadgeCheck size={27}/></span><span><span className="block text-[9px] font-extrabold uppercase tracking-[.16em] text-brand-orange">Quality management</span><span className="mt-1 block font-display text-xl text-brand-midnight">ISO 9001:2015 Certified</span><span className="mt-1 block text-xs text-slate-500">View certificate</span></span><span aria-hidden="true" className="ml-auto text-brand-orange transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span></button>
    <AnimatePresence>{open&&<motion.div data-lenis-prevent role="dialog" aria-modal="true" aria-label="ISO 9001:2015 certificate" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[130] flex items-center justify-center bg-brand-midnight/90 p-4" onClick={()=>setOpen(false)}><button type="button" aria-label="Close certificate" onClick={()=>setOpen(false)} className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white"><X/></button><div className="relative h-[85vh] w-full max-w-3xl" onClick={event=>event.stopPropagation()}><Image src="/images/certificate/page04_1.jpg" alt="Clear Span Events ISO 9001:2015 certificate" fill sizes="90vw" className="object-contain"/></div></motion.div>}</AnimatePresence>
  </>;
}
