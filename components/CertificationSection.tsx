import Reveal from "./Reveal";
import CertificateBadge from "./CertificateBadge";

export default function CertificationSection() {
  return <section className="bg-white py-12 md:py-16"><div className="site-container grid items-center gap-8 rounded-[2rem] border border-brand-midnight/8 bg-brand-warm p-6 md:grid-cols-[1fr_auto] md:p-9"><Reveal><div className="max-w-2xl"><p className="eyebrow">Quality built into every project</p><h2 className="mt-3 font-display text-3xl text-brand-midnight sm:text-4xl">A certified process, from planning to handover.</h2><p className="mt-3 text-sm leading-6 text-slate-600">Clear Span Events is ISO 9001:2015 certified, with documented quality management behind our delivery.</p></div></Reveal><Reveal delay={.08}><CertificateBadge/></Reveal></div></section>;
}
