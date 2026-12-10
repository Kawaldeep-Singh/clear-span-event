import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MoveUpRight } from "lucide-react";
import { heroImageSrc } from "@/lib/settings";
import type { HeroSettings } from "@/lib/settings";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

export default function Hero({ hero }: { hero: HeroSettings }) {
  return <section id="home" className="relative isolate overflow-hidden bg-brand-midnight text-white">
    {/* Uploaded images are already resized to web size by the admin panel, so they skip the optimizer. */}
    <Image src={heroImageSrc(hero.imageVersion)} alt={hero.imageAlt} fill priority quality={90} sizes="100vw" unoptimized={hero.imageVersion > 0} className="ken-burns -z-20 object-cover object-[60%_center]" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,24,50,.94)_0%,rgba(4,24,50,.82)_38%,rgba(4,24,50,.35)_72%,rgba(4,24,50,.2)_100%)]" />
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-[#041832]/90 to-transparent" />

    <div className="site-container flex min-h-[calc(100svh-78px)] flex-col justify-between gap-12 pb-8 pt-16 sm:pt-20 lg:min-h-[640px] lg:pt-24">
      <Reveal className="max-w-[46rem]">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md"><BadgeCheck size={15} className="text-brand-amber" aria-hidden="true" /> {hero.badge}</p>
        <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-.035em] sm:text-6xl lg:text-[4.4rem]">
          {hero.titleMain}{hero.titleHighlight && <> <span className="shimmer-text italic">{hero.titleHighlight}</span></>}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">{hero.description}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" data-quote className="btn-primary group px-7">{hero.primaryButton} <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" /></Link>
          {hero.secondaryButton && <Link href={hero.secondaryLink} className="btn-glass group px-7">{hero.secondaryButton} <MoveUpRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>}
        </div>
      </Reveal>

      <Reveal delay={.15}>
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-white/[.07] backdrop-blur-md sm:grid-cols-4">
          {hero.stats.map((stat, index) => <div key={index} className={`px-5 py-5 transition-colors duration-300 hover:bg-white/[.06] sm:px-7 ${index % 2 ? "border-l border-white/10" : ""} ${index > 1 ? "border-t border-white/10 sm:border-t-0" : ""} ${index === 2 ? "sm:border-l" : ""}`}>
            <dt className="text-[11px] font-semibold uppercase tracking-[.14em] text-white/60">{stat.label}</dt>
            <dd className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-[1.75rem]"><CountUp value={stat.value} /></dd>
          </div>)}
        </dl>
      </Reveal>
    </div>
  </section>;
}
