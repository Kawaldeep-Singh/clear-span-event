"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { site, type ProductCategory } from "@/data/site";
import Reveal from "./Reveal";

export default function FurnitureCollection() {
  const [filter, setFilter] = useState<string>("All");
  const reduceMotion = useReducedMotion();
  const copy = site.sections.collection;
  const products = useMemo(() => filter === "All" ? site.products : site.products.filter(item => item.category === filter), [filter]);
  return <section id="furniture" className="bg-white py-20 md:py-28"><div className="site-container"><Reveal><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div className="max-w-3xl"><p className="eyebrow">{copy.eyebrow}</p><h2 className="section-title mt-4">{copy.title} <span className="italic text-brand-orange">{copy.accent}</span></h2><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">{copy.description}</p></div><Link href="#contact" className="hidden items-center gap-2 border-b border-brand-orange pb-2 text-sm font-bold text-brand-midnight transition hover:text-brand-orange sm:inline-flex">Need help choosing? <ArrowUpRight size={16}/></Link></div></Reveal>
    <div role="tablist" aria-label="Filter furniture by category" className="mt-9 flex gap-2 overflow-x-auto pb-2">{site.filters.map(category => <button key={category} type="button" role="tab" aria-selected={filter === category} onClick={() => setFilter(category)} className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${filter === category ? "bg-brand-midnight text-white shadow-lg shadow-brand-midnight/15" : "border border-brand-midnight/10 bg-white text-brand-midnight/70 hover:border-brand-orange/50 hover:text-brand-orange"}`}>{category}</button>)}</div>
    <motion.div layout className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{products.map((product,index) => { const price = (product as typeof product & {price?: string}).price; return <motion.article layout key={product.name} initial={reduceMotion ? false : {opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:reduceMotion?0:.28,delay:reduceMotion?0:Math.min(index*.025,.15)}} className="group overflow-hidden rounded-[1.7rem] border border-[#EDE7DE] bg-brand-warm shadow-[0_8px_26px_rgba(8,35,69,.045)] transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
      <div className="photo-warm relative h-[225px] overflow-hidden p-4 sm:h-[250px]"><Image src={product.image} alt={product.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 280px" className="object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.055]"/></div>
      <div className="p-5"><span className="text-[9px] font-extrabold uppercase tracking-[.18em] text-brand-orange">{product.category}</span><h3 className="mt-2 font-display text-xl font-medium text-brand-midnight">{product.name}</h3><p className="mt-1.5 min-h-[2.5rem] text-xs leading-5 text-slate-500">{product.tag}</p><div className="mt-4 flex items-center justify-between gap-2 border-t border-brand-midnight/10 pt-4">{price ? <span className="text-xs font-semibold text-brand-midnight">Starting from {price}</span> : <span className="text-[10px] font-medium text-slate-400">Available for your event</span>}<Link href="#contact" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-bold text-brand-midnight shadow-sm ring-1 ring-brand-midnight/10 transition hover:bg-brand-orange hover:text-white hover:ring-brand-orange">Enquire <ArrowUpRight size={13}/></Link></div></div>
    </motion.article>; })}</motion.div>
    <p className="mt-8 text-center text-xs text-slate-500">Showing {products.length} {products.length === 1 ? "piece" : "pieces"} from the collection.</p>
    </div></section>;
}
