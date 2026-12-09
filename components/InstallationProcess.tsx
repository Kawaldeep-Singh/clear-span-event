import Image from "next/image";
import Reveal from "./Reveal";
import { installationSteps } from "@/data/infrastructure";

export default function InstallationProcess() {
  return <section className="relative overflow-hidden bg-brand-midnight py-20 text-white md:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 30% 0%, black, transparent 70%)" }} />
    <div className="site-container relative">
      <Reveal><div className="mb-12 grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-amber">From site plan to handover</p><h2 className="mt-4 font-display text-4xl font-medium tracking-[-.04em] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.05]">Installed by our own <span className="italic text-brand-amber">trained crew.</span></h2></div>
        <p className="max-w-md text-base leading-7 text-white/70 lg:justify-self-end">A highly trained in-house team plans, builds and supports every structure—on schedule, to spec.</p>
      </div></Reveal>

      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {installationSteps.map((step, index) => <li key={step.title}><Reveal delay={index * .05} className="group flex h-full flex-col">
          <div className="relative aspect-[4/3.3] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={step.image} alt={step.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 18vw" className="object-cover transition duration-700 group-hover:scale-[1.05]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-orange text-xs font-bold tabular-nums transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_0_6px_rgba(242,106,16,.22)]">0{index + 1}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent transition-colors duration-500 group-hover:from-brand-amber" />
          </div>
          <h3 className="mt-4 text-base font-semibold transition-colors duration-300 group-hover:text-brand-amber">{step.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-white/65">{step.copy}</p>
        </Reveal></li>)}
      </ol>
    </div>
  </section>;
}
