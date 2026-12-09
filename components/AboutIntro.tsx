import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { pillars } from "@/data/infrastructure";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

export default function AboutIntro({ showVision = false }: { showVision?: boolean }) {
  return <section id="about" className="bg-brand-warm py-20 md:py-28">
    <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <Reveal className="relative">
        <div className="group relative aspect-[4/3.4] overflow-hidden rounded-[1.75rem] bg-brand-midnight shadow-card">
          <Image src="/images/company/page01_1.jpg" alt="Clear Span hard-wall and glass marquee under mature trees" fill sizes="(max-width: 1024px) 90vw, 46vw" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.05]" />
        </div>
        <figure className="absolute -bottom-8 right-4 w-[44%] overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-card transition duration-500 hover:-translate-y-1 hover:rotate-1 sm:right-8">
          <div className="relative aspect-[4/3.2]"><Image src="/images/company/page05_1.jpg" alt="Clear Span Events founders in front of a marquee" fill sizes="240px" className="object-cover object-top" /></div>
          <figcaption className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[.12em] text-brand-midnight">Our foundation</figcaption>
        </figure>
        <div className="float-y absolute -left-3 top-6 rounded-2xl bg-brand-orange px-5 py-4 text-white shadow-[0_14px_30px_rgba(242,106,16,.3)] sm:-left-5">
          <p className="font-display text-3xl font-semibold leading-none"><CountUp value="15+" /></p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[.12em] text-white/90">Years of delivery</p>
        </div>
      </Reveal>

      <Reveal delay={.08} className="pt-6 lg:pt-0">
        <p className="eyebrow">About Clear Span</p>
        <h2 className="section-title mt-4">Reliable spaces, <span className="italic text-brand-orange">wherever the event is.</span></h2>
        <p className="lead mt-5">Clear Span Events &amp; Overlays creates high-quality temporary spaces for conferences, weddings, exhibitions, sports events, live shows and religious gatherings—as well as temporary offices, restaurants, lounges, warehouses and sales offices.</p>
        <ol className="mt-9 divide-y divide-brand-midnight/10 border-y border-brand-midnight/10">
          {pillars.map(item => <li key={item.n} className="group grid grid-cols-[auto_1fr] gap-5 py-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-midnight text-sm font-bold text-white transition duration-300 group-hover:scale-110 group-hover:bg-brand-orange group-hover:shadow-[0_0_0_6px_rgba(242,106,16,.15)]">{item.n}</span>
            <div><h3 className="font-display text-xl font-semibold text-brand-midnight transition-colors duration-300 group-hover:text-brand-orange">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{item.copy}</p></div>
          </li>)}
        </ol>
        {!showVision && <Link href="/about" className="group mt-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-brand-midnight transition-colors hover:text-brand-orange">More about us <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>}
      </Reveal>
    </div>

    {showVision && <div className="site-container mt-20 md:mt-28"><Reveal>
      <figure className="relative overflow-hidden rounded-[2rem] bg-brand-midnight px-7 py-12 text-white md:px-16 md:py-16">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-brand-orange/20" />
        <Quote aria-hidden="true" size={40} className="text-brand-amber" />
        <p className="mt-2 text-xs font-bold uppercase tracking-[.18em] text-brand-amber">Our vision</p>
        <blockquote className="relative mt-4 max-w-4xl font-display text-2xl leading-snug md:text-[2.1rem] md:leading-[1.3]">To become the leading supplier of world-class imported marquees and turnkey event solutions—known for safety, quality, on-time delivery, affordability and sustainability.</blockquote>
        <figcaption className="mt-6 text-sm text-white/65">Clear Span Events Pvt. Ltd.</figcaption>
      </figure>
    </Reveal></div>}
  </section>;
}
