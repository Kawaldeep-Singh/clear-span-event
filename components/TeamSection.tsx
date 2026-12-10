import Image from "next/image";
import { ClipboardList, HardHat, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { teamPhotos } from "@/data/infrastructure";
import { site } from "@/data/site";

const roles = [
  { icon: ClipboardList, title: "Planning", copy: "Layouts, timelines and site surveys" },
  { icon: HardHat, title: "Coordination", copy: "One accountable team on site" },
  { icon: Wrench, title: "Installation", copy: "Structure, flooring and finishing" }
];

// The wide crew photo leads; the other three sit in a row beneath it.
const [lead, ...rest] = [teamPhotos[1], teamPhotos[0], teamPhotos[2], teamPhotos[3]].filter(Boolean);

export default function TeamSection() {
  return <section className="bg-brand-warm py-20 md:py-28"><div className="site-container grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-16">
    <Reveal><div className="max-w-xl">
      <p className="eyebrow">People who make the build happen</p>
      <h2 className="section-title mt-4">Our team, <span className="italic text-brand-orange">on the ground.</span></h2>
      <p className="lead mt-5">Planning, coordination and installation are handled by a team that knows the work from the site up.</p>

      <ul className="mt-8 space-y-3">
        {roles.map(({ icon: Icon, title, copy }) => <li key={title} className="group flex items-center gap-4 rounded-2xl border border-brand-midnight/[.08] bg-white px-4 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-orange/30 hover:shadow-card">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-orange/10 text-brand-orange transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><Icon size={20} aria-hidden="true" /></span>
          <span><span className="block font-semibold text-brand-midnight">{title}</span><span className="block text-sm text-slate-500">{copy}</span></span>
        </li>)}
      </ul>

      <dl className="mt-8 grid grid-cols-3 divide-x divide-brand-midnight/10 border-t border-brand-midnight/10 pt-6">
        {site.stats.slice(0, 3).map(stat => <div key={stat.label} className="px-4 first:pl-0">
          <dd className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl"><CountUp value={stat.value} /></dd>
          <dt className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-slate-500">{stat.label}</dt>
        </div>)}
      </dl>
    </div></Reveal>

    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {lead && <Reveal className="col-span-3"><figure className="group relative aspect-[16/9] overflow-hidden rounded-[1.6rem] bg-brand-midnight shadow-[0_18px_45px_rgba(8,35,69,.14)]">
        <Image src={lead.image} alt={lead.alt} fill sizes="(max-width: 1024px) 90vw, 52vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-midnight/70 via-transparent to-transparent" />
        <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-brand-midnight/40 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-white backdrop-blur-md sm:bottom-5 sm:left-5">The Clear Span crew</figcaption>
      </figure></Reveal>}
      {rest.map((photo, index) => <Reveal key={photo.image} delay={.08 + index * .06}><div className="group relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-brand-midnight">
        <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 1024px) 30vw, 17vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]" />
      </div></Reveal>)}
    </div>
  </div></section>;
}
