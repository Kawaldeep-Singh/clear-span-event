"use client";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, CheckCircle2, ChevronDown, Loader2, X } from "lucide-react";
import { readEnquiry, useEnquiryItems, writeEnquiry } from "./Enquiry";
import { useQuote } from "./quoteContext";
import { useSiteSettings } from "./SiteSettingsContext";
import { telHref, whatsappHref } from "@/lib/settings";
import { eventTypes, marqueeSizes, pagodaInventory, quoteAddOns } from "@/data/infrastructure";

const control = "h-12 w-full rounded-xl border border-brand-midnight/[.12] bg-[#FBFAF8] px-3.5 text-base text-slate-800 transition placeholder:text-slate-400 hover:border-brand-midnight/25 focus:border-brand-navy focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-navy/10 sm:text-sm";
const sizes = [...marqueeSizes.map(size => `Marquee ${size}`), ...pagodaInventory.map(item => `Pagoda ${item.size}`), "Not sure yet"];

function Field({ label, required, className = "", children }: { label: string; required?: boolean; className?: string; children: ReactNode }) {
  return <label className={`block ${className}`}>
    <span className="mb-1.5 block text-[13px] font-semibold text-brand-midnight">{label}{required && <span aria-hidden="true" className="text-brand-orange"> *</span>}</span>
    {children}
  </label>;
}

function Select({ name, placeholder, options, required }: { name: string; placeholder: string; options: string[]; required?: boolean }) {
  const [value, setValue] = useState("");
  return <span className="relative block">
    <select name={name} required={required} value={value} onChange={event => setValue(event.target.value)} className={`${control} cursor-pointer appearance-none pr-10 ${value ? "" : "!text-slate-400"}`}>
      <option value="" disabled>{placeholder}</option>
      {options.map(option => <option key={option} className="text-slate-800">{option}</option>)}
    </select>
    <ChevronDown size={17} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
  </span>;
}

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const shortlist = useEnquiryItems();
  const quote = useQuote();
  const settings = useSiteSettings();
  const primary = settings.phones[0];
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sending || !form.reportValidity()) return;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const summary = {
      name: text("name"), phone: text("phone"), eventType: text("eventType"), city: text("city"),
      startDate: text("startDate"), endDate: text("endDate") || undefined, structureSize: text("structureSize") || undefined,
      guests: text("guests") || undefined, addOns: data.getAll("addOns").map(String), shortlist: text("shortlist") || undefined, message: text("message") || undefined
    };
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...summary, email: text("email"), website: text("website"), page: window.location.pathname })
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({})) as { error?: string };
        setError(result.error || "We couldn’t send your enquiry. Please WhatsApp or call us.");
        return;
      }
    } catch {
      setError("You seem to be offline. Please check your connection or WhatsApp us.");
      return;
    } finally {
      setSending(false);
    }
    writeEnquiry([]);
    setFormKey(key => key + 1);
    if (quote) quote.showThanks(summary);
    else setSent(true);
  }

  if (sent) return <div role="status" className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
    <span className="grid h-14 w-14 place-items-center rounded-full bg-green-50 text-green-600"><CheckCircle2 size={28} aria-hidden="true" /></span>
    <h3 className="mt-5 font-display text-2xl font-semibold text-brand-midnight">Thanks—your brief is ready.</h3>
    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">Our team will call you shortly. For anything urgent, call {primary.name ? `${primary.name} at` : "us on"} <a href={telHref(primary.phone)} className="font-semibold text-brand-midnight underline underline-offset-2">{primary.phone}</a>.</p>
    <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6">Send another enquiry</button>
  </div>;

  return <form key={formKey} onSubmit={submit}>
    <div className={`flex items-baseline gap-4 ${compact ? "justify-end" : "justify-between"}`}>
      {!compact && <h3 className="font-display text-xl font-semibold text-brand-midnight sm:text-2xl">Your event brief</h3>}
      <p className="text-xs text-slate-500"><span className="text-brand-orange">*</span> Required</p>
    </div>

    <div className={`grid gap-x-4 gap-y-4 sm:grid-cols-2 ${compact ? "mt-2" : "mt-5 xl:grid-cols-3"}`}>
      <Field label="Name" required><input data-autofocus name="name" autoComplete="name" required placeholder="Your full name" className={control} /></Field>
      <Field label="Phone" required><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9+() .\-]{8,}" placeholder="+91 98765 43210" className={control} /></Field>
      <Field label="Email" className={compact ? "sm:col-span-2" : "sm:col-span-2 xl:col-span-1"}><input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={control} /></Field>
      <Field label="Event type" required><Select name="eventType" required placeholder="Select type" options={eventTypes} /></Field>
      <Field label="Structure size"><Select name="structureSize" placeholder="Select size" options={sizes} /></Field>
      <Field label="City" required><input name="city" required autoComplete="address-level2" placeholder="Event city" className={control} /></Field>
      <Field label="Start date" required><input name="startDate" required type="date" className={control} /></Field>
      <Field label="End date"><input name="endDate" type="date" className={control} /></Field>
      <Field label="Guests (approx.)"><input name="guests" type="number" inputMode="numeric" min={1} placeholder="e.g. 300" className={control} /></Field>
    </div>

    <fieldset className="mt-5">
      <legend className="mb-2 text-[13px] font-semibold text-brand-midnight">Add-ons <span className="font-normal text-slate-500">(optional)</span></legend>
      <div className="flex flex-wrap gap-2">
        {quoteAddOns.map(item => <label key={item} className="relative cursor-pointer">
          <input type="checkbox" name="addOns" value={item} className="peer sr-only" />
          <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-brand-midnight/[.12] bg-white px-3.5 text-[13px] font-medium text-slate-700 transition hover:border-brand-midnight/30 peer-checked:border-brand-orange peer-checked:bg-[#FFF4E9] peer-checked:text-brand-midnight peer-focus-visible:ring-4 peer-focus-visible:ring-brand-navy/15 [&>svg]:hidden peer-checked:[&>svg]:block">
            <Check size={14} aria-hidden="true" className="text-brand-orange" />{item}
          </span>
        </label>)}
      </div>
    </fieldset>

    {shortlist.length > 0 && <fieldset className="mt-5 rounded-2xl bg-[#FFF8F1] p-4 ring-1 ring-brand-orange/20">
      <legend className="sr-only">Shortlisted items</legend>
      <p className="text-[13px] font-semibold text-brand-midnight">Shortlisted items <span className="font-normal text-slate-500">({shortlist.length})</span></p>
      <input type="hidden" name="shortlist" value={shortlist.join(", ")} />
      <ul className="mt-2.5 flex flex-wrap gap-2">{shortlist.map(item => <li key={item} className="inline-flex items-center gap-0.5 rounded-full bg-white py-0.5 pl-3 pr-0.5 text-xs font-semibold text-brand-midnight ring-1 ring-brand-orange/30">{item}<button type="button" aria-label={`Remove ${item}`} onClick={() => writeEnquiry(readEnquiry().filter(name => name !== item))} className="grid h-8 w-8 place-items-center rounded-full text-slate-500 hover:bg-brand-warm hover:text-brand-midnight"><X size={13} /></button></li>)}</ul>
    </fieldset>}

    <Field label="Message" className="mt-5"><textarea name="message" rows={3} placeholder="Site details, layout ideas or anything else we should know…" className={`${control} h-auto min-h-[96px] resize-y py-3`} /></Field>

    <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>

    {error && <p role="alert" className="mt-5 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-sm leading-5 text-red-700 ring-1 ring-red-200">
      <AlertCircle size={17} aria-hidden="true" className="mt-0.5 shrink-0" />
      <span>{error} <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2">WhatsApp us</a></span>
    </p>}

    <div className="mt-6 flex flex-col-reverse gap-4 border-t border-brand-midnight/[.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs leading-5 text-slate-500 sm:max-w-sm">We usually reply within a working day. Prefer to talk? Call <a href={telHref(primary.phone)} className="font-semibold text-brand-midnight">{primary.phone}</a>.</p>
      <button type="submit" disabled={sending} className="btn-primary group w-full shrink-0 px-7 disabled:cursor-wait disabled:opacity-80 sm:w-auto">
        {sending ? <><Loader2 size={16} aria-hidden="true" className="animate-spin" /> Sending…</> : <>Request a quote <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></>}
      </button>
    </div>
  </form>;
}
