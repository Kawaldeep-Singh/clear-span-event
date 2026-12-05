import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Truck } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./Reveal";
import { RibbonDivider } from "./RibbonShapes";

export default function WashroomShowcase() {
  const photos = site.washrooms.images;
  return <section id="washrooms" className="relative overflow-hidden bg-brand-midnight py-20 text-white md:py-28"><RibbonDivider dark/><div aria-hidden="true" className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-brand-sky/10 blur-[100px]"/><div className="site-container relative z-10 grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
    <Reveal><div className="grid h-[560px] grid-cols-6 grid-rows-6 gap-3 sm:h-[670px] sm:gap-4">
      <div className="group relative col-span-4 row-span-6 overflow-hidden rounded-[2rem] border border-white/10"><Image src={photos[0].src} alt={photos[0].alt} fill sizes="(max-width: 1024px) 60vw, 42vw" className="object-cover transition duration-700 group-hover:scale-[1.035]"/><div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/55 via-transparent to-transparent"/><span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-brand-midnight/40 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.16em] text-white/80 backdrop-blur-md">Real trailer interior</span></div>
      <div className="group relative col-span-2 row-span-3 overflow-hidden rounded-[1.5rem] border border-white/10"><Image src={photos[1].src} alt={photos[1].alt} fill sizes="(max-width: 1024px) 32vw, 20vw" className="object-cover transition duration-700 group-hover:scale-[1.06]"/></div>
      <div className="group relative col-span-2 row-span-3 overflow-hidden rounded-[1.5rem] border border-white/10"><Image src={photos[3].src} alt={photos[3].alt} fill sizes="(max-width: 1024px) 32vw, 20vw" className="object-cover transition duration-700 group-hover:scale-[1.06]"/></div>
    </div></Reveal>
    <Reveal delay={.1}><div className="max-w-xl"><p className="eyebrow !text-brand-amber">A little luxury, wherever you are</p><h2 className="mt-4 font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-.045em] md:text-[3.8rem]">{site.washrooms.title}</h2><p className="mt-5 text-sm leading-7 text-white/65 md:text-base">{site.washrooms.intro}</p><ul className="mt-7 grid gap-3 sm:grid-cols-2">{site.washrooms.features.map(feature => <li key={feature} className="flex items-start gap-3 text-sm text-white/82"><span className="mt-0.5 rounded-full bg-brand-sky/15 p-1 text-brand-sky"><Check size={13}/></span>{feature}</li>)}</ul><Link href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-amber px-6 py-3.5 text-sm font-bold text-brand-midnight transition hover:-translate-y-0.5">Explore Washrooms <ArrowRight size={16}/></Link>
      <div className="mt-10 grid grid-cols-[.7fr_1.3fr] overflow-hidden rounded-2xl border border-white/15 bg-white/[.055] p-2 backdrop-blur"><div className="relative min-h-[112px] overflow-hidden rounded-xl"><Image src={site.washrooms.truckFront} alt="Dedicated vehicle ready to deliver washroom facilities" fill sizes="(max-width: 768px) 35vw, 180px" className="object-cover"/></div><div className="relative min-h-[112px] overflow-hidden rounded-xl"><Image src={site.washrooms.truckSide} alt="Side view of Clear Span dedicated washroom transport vehicle" fill sizes="(max-width: 768px) 55vw, 300px" className="object-cover"/></div><div className="col-span-2 flex items-center gap-2 px-2 pt-3 text-[10px] font-bold uppercase tracking-[.15em] text-white/75"><Truck size={15} className="text-brand-amber"/> We deliver to your venue</div></div>
    </div></Reveal>
  </div></section>;
}
