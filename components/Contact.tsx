import { BadgeCheck, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/settings-server";
import { telHref, whatsappHref } from "@/lib/settings";
import QuoteForm from "./QuoteForm";
import Reveal from "./Reveal";

export default async function Contact() {
  const settings = await getSiteSettings();
  return <section id="contact" className="scroll-mt-20 bg-brand-warm py-12 md:py-16">
    <div className="site-container">
      <Reveal>
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-brand-midnight/[.06] lg:grid-cols-[minmax(300px,380px)_1fr]">
          <aside className="relative isolate overflow-hidden bg-brand-midnight p-6 text-white sm:p-8 lg:p-9">
            <div aria-hidden="true" className="absolute -bottom-24 -right-24 -z-10 h-56 w-56 rounded-full border-[28px] border-brand-orange/15" />
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-amber">Get a quote</p>
            <h2 className="mt-3 font-display text-[1.9rem] font-medium leading-[1.1] tracking-[-.03em] sm:text-4xl">Tell us about <span className="italic text-brand-amber">your event.</span></h2>
            <p className="mt-3 text-sm leading-6 text-white/70">Share the basics—our team will come back with structure options and a quote.</p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <a href={telHref(settings.phones[0].phone)} className="btn min-h-[46px] bg-white px-4 text-brand-midnight hover:bg-brand-warm"><Phone size={16} aria-hidden="true" /> Call</a>
              <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noreferrer" className="btn min-h-[46px] bg-[#1fa855] px-4 text-white hover:bg-[#178f47]"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            </div>

            <ul className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm">
              {settings.phones.map(contact => <li key={contact.phone}><a href={telHref(contact.phone)} className="group flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.07] text-brand-amber transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><Phone size={15} aria-hidden="true" /></span>
                <span><span className="block font-semibold tabular-nums transition-colors group-hover:text-brand-amber">{contact.phone}</span>{contact.name && <span className="block text-xs text-white/55">{contact.name}</span>}</span>
              </a>
                {contact.email && <a href={`mailto:${contact.email}`} className="ml-12 mt-1 block break-all text-[13px] text-white/80 transition-colors hover:text-brand-amber">{contact.email}</a>}
              </li>)}
              <li className="pt-4"><a href={`mailto:${settings.email}`} className="group flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.07] text-brand-amber transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><Mail size={15} aria-hidden="true" /></span>
                <span className="break-all font-semibold transition-colors group-hover:text-brand-amber">{settings.email}</span>
              </a></li>
              {[{ label: "Corporate office", address: settings.corporateAddress }, { label: "Delhi office", address: settings.address }].filter(office => office.address).map(office => <li key={office.label} className="group flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[.07] text-brand-amber transition duration-300 group-hover:bg-brand-orange group-hover:text-white"><MapPin size={15} aria-hidden="true" /></span>
                <span><span className="block font-semibold">{office.label}</span><span className="mt-0.5 block text-[13px] leading-5 text-white/70">{office.address}</span></span>
              </li>)}
            </ul>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-3 py-1.5 text-xs font-semibold text-white/80"><BadgeCheck size={14} aria-hidden="true" className="text-brand-amber" /> ISO 9001:2015 · 15+ years</p>
          </aside>

          <div className="p-5 sm:p-8 lg:p-9"><QuoteForm /></div>
        </div>
      </Reveal>
    </div>
  </section>;
}
