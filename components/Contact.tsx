import { BadgeCheck, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { companyAddress, contacts } from "@/data/infrastructure";
import { site } from "@/data/site";
import QuoteForm from "./QuoteForm";
import Reveal from "./Reveal";

export default function Contact() {
  return <section id="contact" className="scroll-mt-20 bg-brand-warm py-14 md:py-20">
    <div className="site-container">
      <Reveal>
        <div className="grid overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-brand-midnight/[.06] lg:grid-cols-[minmax(300px,380px)_1fr]">
          <aside className="relative isolate overflow-hidden bg-brand-midnight p-6 text-white sm:p-8 lg:p-9">
            <div aria-hidden="true" className="absolute -bottom-24 -right-24 -z-10 h-56 w-56 rounded-full border-[28px] border-brand-orange/15" />
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-amber">Get a quote</p>
            <h2 className="mt-3 font-display text-[1.9rem] font-medium leading-[1.1] tracking-[-.03em] sm:text-4xl">Tell us about <span className="italic text-brand-amber">your event.</span></h2>
            <p className="mt-3 text-sm leading-6 text-white/70">Share the basics—our team will come back with structure options and a quote.</p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <a href={`tel:${contacts[0].tel}`} className="btn min-h-[46px] bg-white px-4 text-brand-midnight hover:bg-brand-warm"><Phone size={16} aria-hidden="true" /> Call</a>
              <a href={site.contact.whatsapp} target="_blank" rel="noreferrer" className="btn min-h-[46px] bg-[#1fa855] px-4 text-white hover:bg-[#178f47]"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            </div>

            <ul className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm">
              {contacts.map(contact => <li key={contact.name}><a href={`tel:${contact.tel}`} className="group flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.07] text-brand-amber transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><Phone size={15} aria-hidden="true" /></span>
                <span><span className="block font-semibold tabular-nums transition-colors group-hover:text-brand-amber">{contact.phone}</span><span className="block text-xs text-white/55">{contact.name}</span></span>
              </a></li>)}
              <li><a href={`mailto:${site.contact.email}`} className="group flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.07] text-brand-amber transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><Mail size={15} aria-hidden="true" /></span>
                <span className="break-all font-semibold transition-colors group-hover:text-brand-amber">{site.contact.email}</span>
              </a></li>
              <li className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.07] text-brand-amber transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><MapPin size={15} aria-hidden="true" /></span>
                <span className="text-[13px] leading-5 text-white/70">{companyAddress}</span>
              </li>
            </ul>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-3 py-1.5 text-xs font-semibold text-white/80"><BadgeCheck size={14} aria-hidden="true" className="text-brand-amber" /> ISO 9001:2015 · 15+ years</p>
          </aside>

          <div className="p-5 sm:p-8 lg:p-9"><QuoteForm /></div>
        </div>
      </Reveal>
    </div>
  </section>;
}
