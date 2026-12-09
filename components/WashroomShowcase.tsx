import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Truck } from "lucide-react";
import { washroomFeatures } from "@/data/rentals";
import Reveal from "./Reveal";

const photos = [
  { src: "/images/washroom-interior-2.jpg", alt: "Washroom basin with backlit mirror and air-conditioner by the entrance" },
  { src: "/images/washroom-interior-3.jpg", alt: "Twin basins and wooden partitions inside the washroom trailer" },
  { src: "/images/washroom-western-toilet-2.jpg", alt: "Western toilet cabin with wood-panelled walls" }
];

export default function WashroomShowcase({ compact = false }: { compact?: boolean }) {
  const [hero, second, third] = photos;
  return <section id="washrooms" className="relative overflow-hidden bg-brand-midnight py-20 text-white md:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-orange/10 blur-[120px]" />
    <div className="site-container relative grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16">
      <Reveal><div className="grid h-[480px] grid-cols-5 grid-rows-2 gap-3 sm:h-[600px] sm:gap-4">
        <div className="group relative col-span-3 row-span-2 overflow-hidden rounded-[1.5rem] ring-1 ring-white/10"><Image src={hero.src} alt={hero.alt} fill sizes="(max-width: 1024px) 55vw, 32vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]" /><span className="absolute bottom-4 left-4 rounded-full bg-[#041832]/60 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">Actual trailer interior</span></div>
        <div className="group relative col-span-2 overflow-hidden rounded-[1.25rem] ring-1 ring-white/10"><Image src={second.src} alt={second.alt} fill sizes="(max-width: 1024px) 38vw, 22vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]" /></div>
        <div className="group relative col-span-2 overflow-hidden rounded-[1.25rem] ring-1 ring-white/10"><Image src={third.src} alt={third.alt} fill sizes="(max-width: 1024px) 38vw, 22vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]" /></div>
      </div></Reveal>

      <Reveal delay={.08}><div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-amber">Luxury portable washrooms</p>
        <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-.035em] sm:text-5xl lg:text-[3.4rem]">Hotel-grade washrooms, <span className="italic text-brand-amber">at any venue.</span></h2>
        <p className="mt-5 max-w-lg text-base leading-7 text-white/70">Convenient, clean washroom facilities for guests at every event—delivered and looked after by our team.</p>
        <ul className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {washroomFeatures.map(feature => <li key={feature.title} className="group flex gap-3">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-orange/20 text-brand-amber transition duration-300 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white"><Check size={14} aria-hidden="true" /></span>
            <span><span className="block text-sm font-semibold text-white">{feature.title}</span><span className="mt-0.5 block text-sm leading-6 text-white/60">{feature.copy}</span></span>
          </li>)}
        </ul>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {compact
            ? <Link href="/washrooms" className="btn-primary group">Explore washrooms <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
            : <Link href="/contact" data-quote className="btn-primary group">Book washrooms <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>}
          <span className="inline-flex items-center gap-2 text-sm text-white/65"><Truck size={17} aria-hidden="true" className="text-brand-amber" /> Delivered on our own vehicle</span>
        </div>
      </div></Reveal>
    </div>
  </section>;
}
