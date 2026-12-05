import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, copy, image, alt }: { eyebrow: string; title: string; copy: string; image: string; alt: string }) {
  return <section className="relative overflow-hidden bg-brand-warm py-14 md:py-20"><div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_.9fr]"><Reveal><div className="max-w-2xl"><p className="eyebrow">{eyebrow}</p><h1 className="mt-4 font-display text-4xl leading-[1.03] tracking-[-.045em] text-brand-midnight sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-5 max-w-xl text-base leading-7 text-slate-600">{copy}</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#dc5d0d]">Plan your structure <ArrowRight size={16}/></Link></div></Reveal><Reveal delay={.12}><div className="relative h-[280px] overflow-hidden rounded-[2rem] shadow-card sm:h-[380px]"><Image src={image} alt={alt} fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/30 to-transparent"/></div></Reveal></div></section>;
}
