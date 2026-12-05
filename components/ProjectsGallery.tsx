"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { projectGallery } from "@/data/infrastructure";
import Reveal from "./Reveal";

export default function ProjectsGallery({ limit }: { limit?: number }) {
  const items = limit ? projectGallery.slice(0, limit) : projectGallery;
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : items[active];
  useEffect(() => {
    if (active === null) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive(index => index === null ? null : (index + 1) % items.length);
      if (event.key === "ArrowLeft") setActive(index => index === null ? null : (index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, items.length]);

  return <section id="projects" className="bg-white py-20 md:py-28"><div className="site-container"><Reveal><div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div className="max-w-3xl"><p className="eyebrow">Built for real-world moments</p><h2 className="section-title mt-4">Projects that <span className="italic text-brand-orange">make an impression.</span></h2><p className="mt-4 text-sm leading-7 text-slate-600">From brand launches and corporate gatherings to weddings and dining environments.</p></div><p className="text-xs font-semibold text-slate-500">Select a project to view it</p></div></Reveal>
    <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">{items.map((item,index)=><Reveal key={item.title} delay={Math.min(index*.04,.2)}><button type="button" onClick={()=>setActive(index)} className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] bg-brand-warm text-left shadow-sm focus-visible:outline-brand-sky"><div className={`relative ${index%4===0?"h-[360px]":index%3===0?"h-[300px]":"h-[245px]"}`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 30vw" className="object-cover transition duration-700 group-hover:scale-[1.045]"/><div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/90 via-transparent to-transparent opacity-90"/><div className="absolute bottom-0 p-5 text-white"><span className="text-[9px] font-extrabold uppercase tracking-[.16em] text-brand-amber">{item.category}</span><h3 className="mt-1.5 font-display text-2xl">{item.title}</h3></div></div></button></Reveal>)}</div>
    <AnimatePresence>{current && <motion.div data-lenis-prevent role="dialog" aria-modal="true" aria-label={`${current.title} project image`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[120] flex items-center justify-center bg-brand-midnight/95 p-4 sm:p-8" onClick={()=>setActive(null)}><button type="button" aria-label="Close project image" className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={()=>setActive(null)}><X/></button><button type="button" aria-label="Previous project" className="absolute left-3 top-1/2 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8" onClick={event=>{event.stopPropagation();setActive(index=>index===null?null:(index-1+items.length)%items.length);}}><ArrowLeft/></button><div className="relative h-[78vh] w-full max-w-6xl" onClick={event=>event.stopPropagation()}><Image src={current.image} alt={current.alt} fill sizes="95vw" className="object-contain"/><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-midnight/90 to-transparent px-4 pb-3 pt-14 text-center"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-brand-amber">{current.category}</p><h3 className="mt-1 font-display text-2xl text-white">{current.title}</h3></div></div><button type="button" aria-label="Next project" className="absolute right-3 top-1/2 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8" onClick={event=>{event.stopPropagation();setActive(index=>index===null?null:(index+1)%items.length);}}><ArrowRight/></button></motion.div>}</AnimatePresence>
    </div></section>;
}
