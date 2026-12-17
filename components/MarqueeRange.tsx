import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { marqueeSizes, pagodaInventory, productRange } from "@/data/infrastructure";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

// Covered in detail by the "Hard wall & glass walls" section on the Marquees page.
const wallProducts = ["Façades", "Hard wall system", "Glass walls & doors"];

/** `full` (home page) shows the whole range and links to the Marquees page. */
export default function MarqueeRange({ full = false }: { full?: boolean }) {
  const products = full ? productRange : productRange.filter(item => !wallProducts.includes(item.title));
  return <section id="marquees" className="bg-white py-14 md:py-20"><div className="site-container">
    <Reveal><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
      <div><p className="eyebrow">Imported structures</p><h2 className="section-title mt-4">One range, <span>every kind of venue.</span></h2></div>
      <p className="lead max-w-xl lg:justify-self-end">German-engineered marquees, pagodas and wall systems—combined to suit your site, guest count and brand.</p>
    </div></Reveal>

    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((item, index) => <Reveal key={item.title} delay={Math.min(index * .05, .2)}>
        <article className="group h-full overflow-hidden rounded-2xl border border-brand-midnight/[.08] bg-white shadow-[0_1px_2px_rgba(8,35,69,.04)] transition duration-300 hover:-translate-y-1 hover:shadow-card">
          <div className="relative aspect-[16/11] overflow-hidden bg-brand-warm"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" className="scale-[1.05] object-cover transition duration-700 group-hover:scale-[1.09]" /></div>
          <div className="p-6"><div className="flex items-baseline gap-3"><span className="text-xs font-bold text-brand-orange">0{index + 1}</span><h3 className="font-display text-[1.4rem] font-semibold text-brand-midnight transition-colors duration-300 group-hover:text-brand-orange">{item.title}</h3></div><p className="mt-2 text-sm leading-6 text-slate-600">{item.copy}</p></div>
        </article>
      </Reveal>)}
    </div>

    <Reveal><div className="mt-6 grid overflow-hidden rounded-2xl bg-brand-midnight text-white lg:grid-cols-2">
      <div className="p-7 md:p-10">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-brand-amber">Marquee spans</p>
        <h3 className="mt-2 font-display text-2xl md:text-3xl">Widths from 15 m to 40 m, lengths up to 100 m.</h3>
        <ul className="mt-6 flex flex-wrap gap-2.5">{marqueeSizes.map(size => <li key={size} className="cursor-default rounded-full border border-white/20 bg-white/[.06] px-4 py-2 text-sm font-semibold tabular-nums transition duration-200 hover:-translate-y-0.5 hover:border-brand-amber hover:bg-brand-amber hover:text-brand-midnight">{size}</li>)}</ul>
      </div>
      <div className="border-t border-white/10 p-7 md:p-10 lg:border-l lg:border-t-0">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-brand-amber">Pagodas in stock</p>
        <h3 className="mt-2 font-display text-2xl md:text-3xl">160 imported pagodas, ready to deploy.</h3>
        <dl className="mt-6 grid grid-cols-3 gap-3">{pagodaInventory.map(item => <div key={item.size} className="rounded-2xl bg-white/[.06] px-4 py-4 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[.1] hover:ring-brand-amber/50"><dt className="text-xs font-semibold text-white/65 tabular-nums">{item.size}</dt><dd className="mt-1 font-display text-2xl font-semibold tabular-nums"><CountUp value={String(item.units)} /><span className="ml-1 text-xs font-sans font-medium text-white/60">units</span></dd></div>)}</dl>
      </div>
    </div></Reveal>

    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
      {full && <Link href="/marquees" className="btn-outline">Explore structures</Link>}
      <Link href="/contact" data-quote className="btn-dark group">Discuss your footprint <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
    </div>
  </div></section>;
}
