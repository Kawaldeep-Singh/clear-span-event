import { Clock3, Gem, HeartHandshake, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./Reveal";
import { RibbonDivider } from "./RibbonShapes";

const icons = { gem: Gem, clock: Clock3, sparkles: Sparkles, heart: HeartHandshake };
export default function WhyUs() {
  return <section id="why-us" className="relative overflow-hidden bg-brand-navy py-20 text-white md:py-28"><RibbonDivider dark/><div aria-hidden="true" className="absolute -left-36 bottom-0 h-80 w-80 rounded-full bg-brand-orange/10 blur-[100px]"/><div className="site-container relative z-10"><Reveal><div className="mb-11 grid gap-5 md:grid-cols-[1fr_.6fr] md:items-end"><div><p className="eyebrow !text-brand-amber">Why Clear Span</p><h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.03] tracking-[-.04em] md:text-6xl">Care behind the scenes.<br/><span className="italic text-brand-amber">Magic in the room.</span></h2></div><p className="max-w-md text-sm leading-7 text-white/65">A considered collection, a dependable crew and one calm team looking after the details from delivery to pickup.</p></div></Reveal>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{site.reasons.map((reason,i) => { const Icon = icons[reason.icon as keyof typeof icons]; return <Reveal key={reason.title} delay={i*.07}><article className="glass-card group relative h-full overflow-hidden rounded-[1.6rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-amber/35 hover:bg-white/10"><span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-amber/70 to-transparent"/><span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-brand-amber/25 bg-brand-amber/10 text-brand-amber transition group-hover:bg-brand-orange group-hover:text-white"><Icon size={21} strokeWidth={1.7}/></span><h3 className="font-display text-2xl font-medium text-white">{reason.title}</h3><p className="mt-2 text-sm leading-6 text-white/62">{reason.copy}</p></article></Reveal>})}</div>
    <Reveal delay={.15}><blockquote className="mt-12 border-l border-brand-amber/60 pl-6 font-display text-2xl italic leading-snug text-white/85 md:ml-8 md:max-w-4xl md:pl-9 md:text-4xl">“{site.quote}”</blockquote></Reveal>
    </div></section>;
}
