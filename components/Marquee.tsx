import { site } from "@/data/site";
export default function Marquee() {
  const items = [...site.marquee, ...site.marquee];
  return <div aria-label={site.marquee.join(" · ")} className="relative z-20 -mt-1 overflow-hidden bg-gradient-to-r from-brand-orange to-brand-amber py-4 text-brand-midnight shadow-[0_15px_30px_rgba(40,20,3,.12)] md:py-5"><div aria-hidden="true" className="marquee-track flex min-h-8 w-max items-center gap-7 whitespace-nowrap">{items.map((word,index) => <span key={`${word}-${index}`} className="flex items-center gap-7 font-display text-xl font-semibold uppercase leading-none tracking-[.08em] md:text-2xl">{word}<span className="text-white/80">✦</span></span>)}</div></div>;
}
