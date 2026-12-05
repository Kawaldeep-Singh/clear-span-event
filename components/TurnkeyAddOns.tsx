import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { addOns } from "@/data/infrastructure";

export default function TurnkeyAddOns() {
  return <section id="add-ons" className="bg-brand-warm py-20 md:py-28"><div className="site-container"><Reveal><div className="mb-10 max-w-3xl"><p className="eyebrow">Complete the guest experience</p><h2 className="section-title mt-4">Turnkey <span className="italic text-brand-orange">add-ons.</span></h2><p className="mt-4 text-sm leading-7 text-slate-600">Furniture and portable washrooms are available as part of the wider infrastructure package.</p></div></Reveal><div className="grid gap-5 md:grid-cols-2">{addOns.map((item,index)=><Reveal key={item.title} delay={index*.08}><article className="group relative grid min-h-[300px] overflow-hidden rounded-[2rem] border border-brand-midnight/8 bg-white sm:grid-cols-[.9fr_1.1fr]"><div className="relative min-h-[200px] overflow-hidden bg-white"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 90vw, 42vw" className="object-contain p-6 mix-blend-multiply transition duration-500 group-hover:scale-[1.04]"/></div><div className="flex flex-col justify-center p-6 sm:p-8"><span className="text-[9px] font-extrabold uppercase tracking-[.18em] text-brand-orange">Turnkey add-on</span><h3 className="mt-2 font-display text-3xl text-brand-midnight">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{item.copy}</p><Link href="/turnkey" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-midnight hover:text-brand-orange">Explore turnkey <ArrowRight size={15}/></Link></div></article></Reveal>)}</div></div></section>;
}
