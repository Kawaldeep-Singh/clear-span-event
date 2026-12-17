import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/settings";
import { getSiteSettings } from "@/lib/settings-server";
import Reveal from "./Reveal";
import { RibbonDivider } from "./RibbonShapes";
export default async function CTA() {
  const settings = await getSiteSettings();
  return <section className="relative isolate overflow-hidden bg-gradient-to-r from-brand-orange via-[#F98A0C] to-brand-amber py-12 text-brand-midnight md:py-16"><div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30"><RibbonDivider dark/></div><div aria-hidden="true" className="absolute -right-28 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full border-[36px] border-white/15"/><div aria-hidden="true" className="absolute -right-14 -top-28 -z-10 h-[23rem] w-[23rem] rounded-full border-[10px] border-brand-sky/25"/>
    <Reveal><div className="site-container flex flex-col justify-between gap-8 md:flex-row md:items-center"><div className="max-w-3xl"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-brand-midnight/60">The next great gathering starts here</p><h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-[-.04em] md:text-6xl">{site.cta.title}</h2><p className="mt-4 max-w-xl text-sm text-brand-midnight/75 md:text-base">{site.cta.copy}</p></div><div className="flex flex-col gap-3 sm:flex-row"><Link href={whatsappHref(settings.whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-midnight px-6 py-4 text-sm font-bold text-white shadow-lg shadow-brand-midnight/20 transition hover:-translate-y-0.5">WhatsApp us <ArrowUpRight size={16}/></Link><Link href={telHref(settings.mainPhone)} className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-midnight/25 px-6 py-4 text-sm font-bold transition hover:bg-white/20"><Phone size={16}/> Call us</Link></div></div></Reveal>
  </section>;
}
