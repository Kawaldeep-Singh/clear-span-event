"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { eventTypes, marqueeSizes, quoteAddOns } from "@/data/infrastructure";

const inputClass = "mt-2 w-full rounded-xl border border-brand-midnight/10 bg-white px-4 py-3.5 text-sm font-normal text-slate-800 placeholder:text-slate-400 focus:border-brand-sky focus:outline-none";
export default function QuoteForm() {
  const [sent,setSent] = useState(false);
  function submit(event:FormEvent<HTMLFormElement>) { event.preventDefault(); if (!event.currentTarget.reportValidity()) return; setSent(true); event.currentTarget.reset(); }
  return <form onSubmit={submit} className="rounded-[2rem] border border-brand-midnight/8 bg-brand-warm p-6 shadow-card md:p-9">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="text-xs font-bold text-brand-midnight">Name<input name="name" autoComplete="name" required placeholder="Your name" className={inputClass}/></label>
      <label className="text-xs font-bold text-brand-midnight">Phone<input name="phone" type="tel" autoComplete="tel" required pattern="[0-9+() .-]{8,}" placeholder="+91" className={inputClass}/></label>
      <label className="text-xs font-bold text-brand-midnight">Email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" className={inputClass}/></label>
      <label className="text-xs font-bold text-brand-midnight">Event type<select name="eventType" required defaultValue="" className={inputClass}><option value="" disabled>Select event type</option>{eventTypes.map(type=><option key={type}>{type}</option>)}</select></label>
      <label className="text-xs font-bold text-brand-midnight">Marquee size<select name="marqueeSize" required defaultValue="" className={inputClass}><option value="" disabled>Select a marquee size</option>{[...marqueeSizes,...["Pagoda 3 × 3 mtr","Pagoda 5 × 5 mtr","Pagoda 6 × 6 mtr","Not sure yet"]].map(size=><option key={size}>{size}</option>)}</select></label>
      <label className="text-xs font-bold text-brand-midnight">Event city<input name="city" required autoComplete="address-level2" placeholder="City" className={inputClass}/></label>
      <label className="text-xs font-bold text-brand-midnight">Event start date<input name="startDate" required type="date" className={inputClass}/></label>
      <label className="text-xs font-bold text-brand-midnight">Event end date<input name="endDate" required type="date" className={inputClass}/></label>
      <fieldset className="sm:col-span-2"><legend className="text-xs font-bold text-brand-midnight">Turnkey add-ons</legend><div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{quoteAddOns.map(item=><label key={item} className="flex items-center gap-2.5 rounded-xl border border-brand-midnight/8 bg-white px-3 py-3 text-xs font-medium text-slate-700"><input type="checkbox" name="addOns" value={item} className="h-4 w-4 accent-[#F26A10]"/>{item}</label>)}</div></fieldset>
      <label className="text-xs font-bold text-brand-midnight sm:col-span-2">Message<textarea name="message" rows={4} placeholder="Tell us about the site, guest count or event plan…" className={`${inputClass} resize-y`}/></label>
    </div>
    <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#da5a06]">Request a quote <span aria-hidden="true">↗</span></button>
    {sent&&<p role="status" className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700"><CheckCircle2 size={17}/> Thanks—your details are ready. Call us directly to confirm the project enquiry.</p>}
    <p className="mt-3 text-[10px] leading-5 text-slate-500">This website form is a front-end demo and is not connected to an inbox yet. For a direct enquiry, call Narender Rathore at +91 93100 91706.</p>
  </form>;
}
