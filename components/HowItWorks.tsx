import { site } from "@/data/site";
import Reveal from "./Reveal";
export default function HowItWorks() {
  return <section className="bg-white py-20 md:py-28"><div className="site-container"><Reveal><div className="mb-14 text-center"><p className="eyebrow">Easy from the first hello</p><h2 className="section-title mt-4">Four steps. <span className="italic text-brand-orange">One lovely event.</span></h2></div></Reveal>
    <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{site.steps.map((step,i)=><Reveal key={step.n} delay={i*.08}><article className="relative border-t border-brand-midnight/15 pt-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0"><div className="font-display text-6xl font-medium leading-none text-brand-orange/80 md:text-7xl">{step.n}</div><span className="absolute right-0 top-8 h-px w-10 bg-brand-amber lg:right-auto lg:top-5 lg:left-6 lg:w-[calc(100%-3.5rem)]"/><h3 className="mt-6 font-display text-2xl text-brand-midnight">{step.title}</h3><p className="mt-2 max-w-[260px] text-sm leading-6 text-slate-600">{step.copy}</p></article></Reveal>)}</div>
  </div></section>;
}
