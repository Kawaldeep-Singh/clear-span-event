import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, BadgeCheck, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { getSiteSettings } from "@/lib/settings-server";
import { telHref, whatsappHref } from "@/lib/settings";

const socialIcons = { Instagram, Facebook, LinkedIn: Linkedin };

const solutions = [
  { label: "German marquees", href: "/marquees" },
  { label: "Pagodas & gazebos", href: "/marquees" },
  { label: "Turnkey event builds", href: "/turnkey" },
  { label: "Furniture rental", href: "/furniture" },
  { label: "Luxury washrooms", href: "/washrooms" },
  { label: "Past projects", href: "/projects" }
];

const stats = site.stats.slice(0, 3);

function ColumnTitle({ children }: { children: string }) {
  return <h3 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[.18em] text-white">
    <span aria-hidden="true" className="h-px w-5 bg-brand-orange" />{children}
  </h3>;
}

const linkClass = "group inline-flex min-h-[36px] items-center text-sm text-white/65 transition-colors hover:text-white";

export default async function Footer() {
  const settings = await getSiteSettings();
  return <footer className="relative isolate overflow-hidden bg-[#031a34] text-white">
    <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(11,74,143,.45),transparent)]" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.035] [background-image:linear-gradient(rgba(255,255,255,.9)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.9)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

    {/* CTA banner */}
    <div className="site-container pt-14 md:pt-20">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-brand-midnight ring-1 ring-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)]">
        <Image src="/images/projects/page16_1.jpg" alt="" fill sizes="(min-width: 1024px) 1200px, 100vw" className="-z-20 object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-midnight via-brand-midnight/[.93] to-brand-midnight/55 max-md:bg-brand-midnight/90" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-orange via-brand-amber to-brand-orange" />
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-amber">Planning an event?</p>
            <h2 className="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-.03em] sm:text-4xl lg:text-[2.75rem]">Your venue. <span className="italic text-brand-amber">Ready for the moment.</span></h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 md:text-base md:leading-7">{site.cta.copy}</p>
            <dl className="mt-7 grid grid-cols-3 divide-x divide-white/15 sm:flex">
              {stats.map(stat => <div key={stat.label} className="px-3 first:pl-0 sm:px-7">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="whitespace-nowrap font-display text-xl font-medium tabular-nums text-white sm:text-3xl">{stat.value}</dd>
                <dd className="mt-1 text-[10px] font-semibold uppercase leading-tight tracking-[.1em] text-white/55 sm:text-[11px] sm:tracking-[.12em]">{stat.label}</dd>
              </div>)}
            </dl>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact" data-quote className="btn-primary min-h-[52px] px-7">Get a quote <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noreferrer" className="btn min-h-[52px] bg-white/10 px-7 text-white ring-1 ring-white/20 backdrop-blur hover:bg-white/20"><MessageCircle size={17} aria-hidden="true" /> WhatsApp us</a>
          </div>
        </div>
      </div>
    </div>

    {/* Main columns */}
    <div className="site-container grid gap-x-8 gap-y-11 pb-4 pt-14 sm:grid-cols-2 md:pt-16 lg:grid-cols-[1.35fr_.75fr_.95fr_1.25fr]">
      <div className="sm:col-span-2 lg:col-span-1">
        <Link href="/" aria-label="Clear Span Events home" className="inline-flex items-center gap-3.5">
          <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,.25)]"><Image src="/logo-transparent.png" alt="" fill sizes="56px" className="object-contain p-1.5" /></span>
          <span className="leading-tight"><span className="block font-display text-xl font-medium tracking-[-.02em]">Clear Span Events</span><span className="block text-[11px] font-semibold uppercase tracking-[.16em] text-white/50">Pvt. Ltd. · New Delhi</span></span>
        </Link>
        <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">{site.footer.about}</p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/[.06] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.12em] text-white/80 ring-1 ring-white/10"><BadgeCheck size={15} aria-hidden="true" className="text-brand-amber" /> ISO 9001:2015 certified</p>
        <div className="mt-6 flex gap-2.5">{site.social.map(item => { const Icon = socialIcons[item.label as keyof typeof socialIcons]; return <a key={item.label} href={item.href} aria-label={item.label} className="grid h-11 w-11 place-items-center rounded-xl bg-white/[.06] text-white/70 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-brand-orange hover:text-white hover:ring-brand-orange"><Icon size={17} aria-hidden="true" /></a>; })}</div>
      </div>

      <nav aria-label="Footer">
        <ColumnTitle>Explore</ColumnTitle>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 sm:grid-cols-1">{site.nav.map(item => <li key={item.href}><Link href={item.href} className={linkClass}><span className="h-1 w-0 rounded-full bg-brand-orange transition-all group-hover:mr-2 group-hover:w-2.5" aria-hidden="true" />{item.label}</Link></li>)}</ul>
      </nav>

      <div>
        <ColumnTitle>Solutions</ColumnTitle>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 sm:grid-cols-1">{solutions.map(item => <li key={item.label}><Link href={item.href} className={linkClass}><span className="h-1 w-0 rounded-full bg-brand-orange transition-all group-hover:mr-2 group-hover:w-2.5" aria-hidden="true" />{item.label}</Link></li>)}</ul>
      </div>

      <div className="sm:col-span-2 lg:col-span-1">
        <ColumnTitle>Get in touch</ColumnTitle>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {settings.phones.map(contact => <li key={contact.phone}><a href={telHref(contact.phone)} className="group flex items-center gap-3 rounded-2xl bg-white/[.04] p-3 ring-1 ring-white/[.08] transition hover:bg-white/[.08] hover:ring-white/20">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-orange/15 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white"><Phone size={16} aria-hidden="true" /></span>
            <span className="min-w-0"><span className="block text-sm font-semibold tabular-nums">{contact.phone}</span><span className="block text-xs text-white/50">{contact.name}</span></span>
          </a></li>)}
          <li className="sm:col-span-2 lg:col-span-1"><a href={`mailto:${settings.email}`} className="group flex items-center gap-3 rounded-2xl bg-white/[.04] p-3 ring-1 ring-white/[.08] transition hover:bg-white/[.08] hover:ring-white/20">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-orange/15 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white"><Mail size={16} aria-hidden="true" /></span>
            <span className="min-w-0 break-all text-sm font-semibold">{settings.email}</span>
          </a></li>
        </ul>
        <p className="mt-4 flex items-start gap-3 text-sm leading-6 text-white/60"><MapPin size={16} aria-hidden="true" className="mt-1 shrink-0 text-brand-amber" />{settings.address}</p>
      </div>
    </div>

    {/* Wordmark */}
    <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
      <p className="site-container -mb-[.18em] whitespace-nowrap text-center font-display text-[17vw] font-semibold leading-none tracking-[-.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.09)] lg:text-[12.5rem]">Clear Span</p>
    </div>

    {/* Bottom bar */}
    <div className="relative border-t border-white/10 bg-[#021428]">
      <div className="site-container flex flex-col gap-3 py-5 pr-16 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between md:pr-20">
        <span>© {new Date().getFullYear()} Clear Span Events Pvt. Ltd. All rights reserved.</span>
        <div className="flex items-center justify-between gap-6">
          <span>Imported German marquees · Turnkey event infrastructure</span>
          <a href="#top" aria-label="Back to top" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/[.06] text-white/70 ring-1 ring-white/10 transition hover:bg-brand-orange hover:text-white"><ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </footer>;
}
