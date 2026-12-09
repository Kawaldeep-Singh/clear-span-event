import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { luxuryFurniture, eventEssentials } from "@/data/rentals";
import Reveal from "./Reveal";

export default function TurnkeyAddOns() {
  return <section id="add-ons" className="bg-brand-warm py-20 md:py-28"><div className="site-container">
    <Reveal><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
      <div><p className="eyebrow">Rentals &amp; add-ons</p><h2 className="section-title mt-4">Everything inside <span className="italic text-brand-orange">the marquee, too.</span></h2></div>
      <p className="lead max-w-xl lg:justify-self-end">Furnish the venue and look after your guests with our own rental inventory—planned into the same layout and delivered by the same crew.</p>
    </div></Reveal>

    <div className="mt-12 grid gap-5 lg:grid-cols-2">
      <Reveal><Link href="/furniture" className="group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-midnight/[.08] transition duration-300 hover:-translate-y-1 hover:shadow-card">
        <div className="relative flex-1 bg-[radial-gradient(ellipse_at_50%_60%,#fff_0%,#F3EEE6_75%)]"><Image src="/images/sofa-set-cream-1.jpg" alt="Linen lounge sofas arranged around a marble pedestal table" fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-contain p-8 mix-blend-multiply transition duration-700 group-hover:scale-[1.04]" /></div>
        <div className="flex items-end justify-between gap-6 p-7 md:p-9">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-brand-orange">Furniture rental</p><h3 className="mt-2 font-display text-3xl font-semibold text-brand-midnight">Luxury &amp; event furniture</h3><p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{luxuryFurniture.length + eventEssentials.length}+ lines of sofas, chairs, tables, office sets and queue managers—with stock and rates listed.</p></div>
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-midnight text-white transition group-hover:bg-brand-orange"><ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" /></span>
        </div>
      </Link></Reveal>

      <Reveal delay={.08}><Link href="/washrooms" className="group relative flex h-full min-h-[460px] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-brand-midnight text-white transition duration-300 hover:-translate-y-1 hover:shadow-card">
        <Image src="/images/washroom-interior-1.jpg" alt="Luxury washroom trailer interior with twin basins and wood flooring" fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041832] via-[#041832]/55 to-transparent" />
        <div className="relative flex items-end justify-between gap-6 p-7 md:p-9">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-brand-amber">Washroom rental</p><h3 className="mt-2 font-display text-3xl font-semibold">Luxury portable washrooms</h3><p className="mt-2 max-w-md text-sm leading-6 text-white/75">Separate male and female sections, air-conditioned, cleaned throughout the event. Chemical toilets also available.</p></div>
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand-midnight transition group-hover:bg-brand-orange group-hover:text-white"><ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" /></span>
        </div>
      </Link></Reveal>
    </div>
  </div></section>;
}
