"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Package, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import type { RentalItem } from "@/data/rentals";
import { showRentalPrices } from "@/data/rentals";
import { useEnquiry } from "./Enquiry";
import Reveal from "./Reveal";
import { CatalogueFillerCard } from "./GridFiller";
import { emptyCells, fillerClasses } from "@/lib/gridFill";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  categories: readonly string[];
  items: RentalItem[];
  tone?: "light" | "warm";
  note?: string;
};

export default function RentalCatalogue({ id, eyebrow, title, accent, description, categories, items, tone = "light", note }: Props) {
  const [filter, setFilter] = useState<string>("All");
  const reduce = useReducedMotion();
  const { toggle, has } = useEnquiry();
  const visible = useMemo(() => filter === "All" ? items : items.filter(item => item.category === filter), [filter, items]);
  const count = (category: string) => category === "All" ? items.length : items.filter(item => item.category === category).length;

  return <section id={id} className={`${tone === "warm" ? "bg-brand-warm" : "bg-white"} scroll-mt-24 py-20 md:py-28`}><div className="site-container">
    <Reveal><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
      <div><p className="eyebrow">{eyebrow}</p><h2 className="section-title mt-4">{title} <span className="italic text-brand-orange">{accent}</span></h2></div>
      <p className="lead max-w-xl lg:justify-self-end">{description}</p>
    </div></Reveal>

    {categories.length > 1 && <div role="group" aria-label={`Filter ${title.toLowerCase()} by category`} className="-mx-[5vw] mt-10 flex gap-2 overflow-x-auto px-[5vw] pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {categories.map(category => {
        const selected = category === filter;
        return <button key={category} type="button" aria-pressed={selected} onClick={() => setFilter(category)} className={`chip shrink-0 gap-2 ${selected ? "border-brand-midnight bg-brand-midnight text-white" : "border-brand-midnight/15 bg-white text-brand-midnight hover:border-brand-midnight/40"}`}>
          {category}<span className={`rounded-full px-1.5 text-[11px] tabular-nums ${selected ? "bg-white/15 text-white" : "bg-brand-warm text-slate-500"}`}>{count(category)}</span>
        </button>;
      })}
    </div>}

    <motion.ul layout={!reduce} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map(item => {
          const added = has(item.name);
          const contain = (item.fit ?? (item.stock ? "contain" : "cover")) === "contain";
          return <motion.li layout={!reduce} key={item.id} initial={reduce ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: .97 }} transition={{ duration: .22 }}>
            <article className={`group flex h-full flex-col overflow-hidden rounded-[1.25rem] border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card ${added ? "border-brand-orange/60 ring-2 ring-brand-orange/20" : "border-brand-midnight/[.08]"}`}>
              <div className={`relative aspect-[4/3] overflow-hidden ${contain ? "bg-[#F7F5F1]" : "bg-brand-midnight"}`}>
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 22vw" className={`${contain ? "object-contain p-5 mix-blend-multiply" : "object-cover"} transition duration-500 group-hover:scale-[1.04]`} />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand-midnight shadow-sm backdrop-blur">{item.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold leading-snug text-brand-midnight transition-colors duration-300 group-hover:text-brand-orange">{item.name}</h3>
                {item.stock && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500"><Package size={13} aria-hidden="true" />{item.stock} available</p>}
                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  {item.price
                    ? showRentalPrices
                      ? <p className="leading-tight"><span className="block font-display text-lg font-semibold tabular-nums text-brand-midnight">{item.price}</span><span className="text-[11px] text-slate-500">{item.unit}</span></p>
                      : <p className="text-xs font-semibold text-slate-500">Price on request</p>
                    : <p className="text-xs font-semibold text-slate-500">Quote on request</p>}
                  <button type="button" onClick={() => toggle(item.name)} aria-pressed={added} aria-label={added ? `Remove ${item.name} from enquiry` : `Add ${item.name} to enquiry`} className={`group/btn inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition active:scale-95 ${added ? "bg-brand-orange text-white" : "bg-brand-warm text-brand-midnight ring-1 ring-brand-midnight/10 hover:bg-brand-midnight hover:text-white"}`}>
                    {added ? <><Check size={14} aria-hidden="true" className="pop" /> Added</> : <><Plus size={14} aria-hidden="true" className="transition-transform duration-300 group-hover/btn:rotate-90" /> Enquire</>}
                  </button>
                </div>
              </div>
            </article>
          </motion.li>;
        })}
      </AnimatePresence>
      {/* Fills the empty slots of the last row, whatever the filter shows. */}
      <motion.li layout={!reduce} key="filler" className={fillerClasses({ sm: emptyCells(visible.length, 2), lg: emptyCells(visible.length, 3), xl: emptyCells(visible.length, 4) })}><CatalogueFillerCard /></motion.li>
    </motion.ul>
    {note && <p className="mt-8 text-center text-xs leading-5 text-slate-500">{note}</p>}
  </div></section>;
}
