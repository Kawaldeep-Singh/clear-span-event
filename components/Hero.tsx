import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "./Reveal";

function HeroStats({ className = "" }: { className?: string }) {
  return <div className={`grid grid-cols-2 gap-y-5 border-t border-brand-midnight/10 pt-5 sm:grid-cols-4 sm:gap-0 ${className}`}>{site.stats.map((stat,index)=><div key={stat.label} className={`pr-3 ${index>0?"sm:border-l sm:border-brand-midnight/10 sm:pl-4":""}`}><div className="font-display text-xl font-semibold text-brand-midnight sm:text-2xl">{stat.value}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.1em] text-slate-500 sm:text-[10px]">{stat.label}</div></div>)}</div>;
}

export default function Hero() {
  return <section id="home" className="relative overflow-hidden bg-[#FBF8F2] pb-16 pt-12 text-brand-midnight sm:pb-20 sm:pt-16 lg:min-h-[680px] lg:py-16" style={{backgroundImage:"radial-gradient(ellipse at 14% 18%, rgba(242,106,16,.08), transparent 34%), radial-gradient(ellipse at 82% 72%, rgba(11,74,143,.07), transparent 36%), linear-gradient(135deg, #fffdf9 0%, #fbf8f2 54%, #f7f2e9 100%)"}}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-24 h-[35rem] w-[35rem] rounded-full bg-brand-amber/10 blur-3xl" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-35" style={{backgroundImage:"radial-gradient(rgba(11,74,143,.14) 1px, transparent 1px)",backgroundSize:"25px 25px",maskImage:"linear-gradient(90deg, black 0%, transparent 68%)"}} />
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-35" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none">
      <path d="M-120 105C110 110 105 296 337 320S552 464 390 735" stroke="#F26A10" strokeOpacity=".22" strokeWidth="2"/>
      <path d="M-155 76C75 82 74 268 305 292S520 436 358 707" stroke="#0B4A8F" strokeOpacity=".16" strokeWidth="1.5"/>
      <path d="M1060-70C1265 72 1305 170 1505 222" stroke="#F26A10" strokeOpacity=".18" strokeWidth="2"/>
      <path d="M1038-102C1243 40 1283 138 1483 190" stroke="#0B4A8F" strokeOpacity=".14" strokeWidth="1.5"/>
    </svg>
    <div className="site-container relative z-10 grid items-center gap-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-14">
      <Reveal><div className="max-w-2xl py-4 lg:py-0">
        <h1 className="font-display text-[1.55rem] font-medium leading-[1.08] tracking-[-.05em] sm:text-[2.15rem] md:text-[2.35rem] lg:text-[2.4rem] xl:text-[2.6rem]"><span className="block whitespace-nowrap text-brand-midnight">{site.hero.titleSans}</span><span className="mt-1 block whitespace-nowrap italic text-brand-orange">{site.hero.titleSerif}</span></h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">{site.hero.description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-bold text-white shadow-lg shadow-brand-orange/20 transition hover:-translate-y-0.5 hover:bg-[#dc5d0d]">Discuss your project <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110"/></Link><Link href="/projects" className="group inline-flex items-center justify-center gap-2 rounded-full border border-brand-midnight/15 bg-white px-7 py-4 font-semibold text-brand-midnight transition hover:border-brand-midnight/35">View projects <MoveUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></Link></div>
        <HeroStats className="mt-9 hidden lg:grid" />
      </div></Reveal>
      <Reveal delay={.12}><div className="relative mx-auto h-[270px] w-full max-w-[600px] sm:h-[350px] lg:h-[480px] xl:h-[500px]"><div className="group absolute inset-x-[7%] inset-y-0 overflow-hidden rounded-[2rem] bg-brand-midnight shadow-[0_28px_70px_rgba(8,35,69,.18)] sm:inset-x-[10%]"><Image src="/images/structures/hero-marquee-4k.jpg" alt="Clear Span event pavilion in a landscaped venue" fill priority quality={95} sizes="(max-width: 768px) 88vw, 520px" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/75 via-transparent to-brand-midnight/5"/><div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white"><div><span className="text-[9px] font-bold uppercase tracking-[.17em] text-brand-amber">Built around the brief</span><p className="mt-1 font-display text-xl sm:text-2xl">{site.hero.badge}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 backdrop-blur transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-105"><ArrowRight size={17}/></span></div></div><div className="absolute -bottom-3 -left-1 h-[34%] w-[38%] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-white shadow-card sm:-left-2"><Image src="/images/structures/hero-media-centre-4k.jpg" alt="Hero Women’s Indian Open 2024 media centre marquee" fill quality={95} sizes="230px" className="object-cover"/></div><div aria-hidden="true" className="absolute -right-2 top-[8%] h-20 w-20 rounded-full border border-brand-orange/30 sm:-right-1"/></div></Reveal>
      <HeroStats className="lg:hidden" />
    </div>
  </section>;
}
