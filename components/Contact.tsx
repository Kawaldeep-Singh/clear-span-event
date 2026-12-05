import QuoteForm from "./QuoteForm";
import ContactDetails from "./ContactDetails";
import Reveal from "./Reveal";

export default function Contact() {
  return <section id="contact" className="bg-white py-20 md:py-28"><div className="site-container"><Reveal><div className="mb-10 max-w-3xl"><p className="eyebrow">Start with the brief</p><h2 className="section-title mt-4">Tell us about <span className="italic text-brand-orange">your event.</span></h2><p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">Share your structure size, city, dates and the services you need. Our team will help map the next steps.</p></div></Reveal><div className="grid gap-6 lg:grid-cols-[1.12fr_.88fr]"><Reveal><QuoteForm/></Reveal><Reveal delay={.1}><ContactDetails/></Reveal></div></div></section>;
}
