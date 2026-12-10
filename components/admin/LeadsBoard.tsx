"use client";
import { CalendarDays, ChevronDown, Download, Inbox, Mail, MapPin, MessageCircle, Phone, Search, Trash2, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { telHref, whatsappHref } from "@/lib/settings";

export type LeadStatus = "new" | "contacted" | "quoted" | "won" | "lost";
export type AdminLead = {
  id: string; name: string; phone: string; email: string; eventType: string; structureSize: string; city: string;
  startDate: string; endDate: string; guests: string; addOns: string[]; shortlist: string; message: string; page: string;
  status: LeadStatus; note: string; createdAt: string; updatedAt: string;
};

const STATUSES: { value: LeadStatus; label: string; tone: string }[] = [
  { value: "new", label: "New", tone: "bg-orange-50 text-orange-700 ring-orange-200" },
  { value: "contacted", label: "Contacted", tone: "bg-sky-50 text-sky-700 ring-sky-200" },
  { value: "quoted", label: "Quoted", tone: "bg-violet-50 text-violet-700 ring-violet-200" },
  { value: "won", label: "Won", tone: "bg-green-50 text-green-700 ring-green-200" },
  { value: "lost", label: "Lost", tone: "bg-slate-100 text-slate-600 ring-slate-200" }
];
const statusOf = (value: LeadStatus) => STATUSES.find(item => item.value === value) ?? STATUSES[0];
const date = (value: string, withTime = false) => value ? new Date(value.length === 10 ? `${value}T00:00:00` : value).toLocaleString("en-IN", withTime ? { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" } : { day: "numeric", month: "short", year: "numeric" }) : "";

export default function LeadsBoard({ initialLeads, failed }: { initialLeads: AdminLead[]; failed: boolean }) {
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState<LeadStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const counts = useMemo(() => Object.fromEntries(STATUSES.map(s => [s.value, leads.filter(lead => lead.status === s.value).length])) as Record<LeadStatus, number>, [leads]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter(lead => (filter === "all" || lead.status === filter) && (!q || [lead.name, lead.phone, lead.email, lead.city, lead.eventType].some(value => value.toLowerCase().includes(q))));
  }, [leads, filter, query]);

  function flash(text: string) { setMessage(text); window.setTimeout(() => setMessage(""), 2500); }

  async function update(id: string, patch: Partial<Pick<AdminLead, "status" | "note">>) {
    const previous = leads;
    setLeads(list => list.map(lead => lead.id === id ? { ...lead, ...patch } : lead));
    const response = await fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) }).catch(() => null);
    if (!response?.ok) { setLeads(previous); flash("Could not save. Please try again."); return; }
    flash("Saved");
  }

  async function remove(lead: AdminLead) {
    if (!window.confirm(`Delete the enquiry from ${lead.name}? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/leads/${lead.id}`, { method: "DELETE" }).catch(() => null);
    if (!response?.ok) { flash("Could not delete. Please try again."); return; }
    setLeads(list => list.filter(item => item.id !== lead.id));
    flash("Lead deleted");
  }

  return <div>
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div><h1 className="font-display text-3xl text-brand-midnight">Leads</h1><p className="mt-1 text-sm text-slate-500">Every enquiry sent from the website’s quote form.</p></div>
      <a href="/api/admin/leads/export" className="btn-outline min-h-[42px] self-start px-4 sm:self-auto"><Download size={16} aria-hidden="true" /> Download Excel (CSV)</a>
    </header>

    <dl className="mt-6 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
      <div className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:p-4"><dt className="text-xs font-semibold text-slate-500">Total</dt><dd className="mt-0.5 text-xl font-semibold tabular-nums text-brand-midnight sm:text-2xl">{leads.length}</dd></div>
      {STATUSES.map(s => <div key={s.value} className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:p-4"><dt className="text-xs font-semibold text-slate-500">{s.label}</dt><dd className="mt-0.5 text-xl font-semibold tabular-nums text-brand-midnight sm:text-2xl">{counts[s.value]}</dd></div>)}
    </dl>

    <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div role="group" aria-label="Filter by status" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {([{ value: "all", label: `All (${leads.length})` }, ...STATUSES.map(s => ({ value: s.value, label: `${s.label} (${counts[s.value]})` }))] as { value: LeadStatus | "all"; label: string }[]).map(item =>
          <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)} className={`chip shrink-0 min-h-[38px] ${filter === item.value ? "border-brand-midnight bg-brand-midnight text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"}`}>{item.label}</button>)}
      </div>
      <label className="relative block lg:w-72"><span className="sr-only">Search leads</span><Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search name, phone, city…" className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 text-base focus:border-brand-navy focus:outline-none focus:ring-4 focus:ring-brand-navy/10 sm:text-sm" /></label>
    </div>

    {failed && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">Could not connect to the database. Check DATABASE_URI and try again.</p>}

    {!failed && visible.length === 0 && <div className="mt-6 grid place-items-center rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-slate-200">
      <Inbox size={34} aria-hidden="true" className="text-slate-300" />
      <p className="mt-3 font-semibold text-brand-midnight">{leads.length ? "No leads match this filter" : "No leads yet"}</p>
      <p className="mt-1 text-sm text-slate-500">{leads.length ? "Try another status or search." : "New enquiries from the website will appear here."}</p>
    </div>}

    <ul className="mt-6 space-y-3">
      {visible.map(lead => {
        const open = openId === lead.id;
        const status = statusOf(lead.status);
        const dates = [date(lead.startDate), date(lead.endDate)].filter(Boolean).join(" – ");
        return <li key={lead.id} className={`overflow-hidden rounded-2xl bg-white ring-1 transition ${open ? "ring-brand-navy/30 shadow-card" : "ring-slate-200"}`}>
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
            <button type="button" onClick={() => setOpenId(open ? null : lead.id)} aria-expanded={open} className="flex min-w-0 flex-1 items-start gap-3 text-left">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-midnight text-sm font-bold uppercase text-white">{lead.name.charAt(0)}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className="font-semibold text-brand-midnight">{lead.name}</span>{lead.status === "new" && <span className="h-2 w-2 rounded-full bg-brand-orange" aria-label="new" />}<span className="text-xs text-slate-400">{date(lead.createdAt, true)}</span></span>
                <span className="mt-0.5 block truncate text-sm text-slate-500">{lead.eventType} · {lead.city}{dates ? ` · ${dates}` : ""}</span>
              </span>
              <ChevronDown size={18} aria-hidden="true" className={`ml-auto mt-2 shrink-0 text-slate-400 transition-transform sm:hidden ${open ? "rotate-180" : ""}`} />
            </button>
            <div className="flex items-center gap-2">
              <a href={telHref(lead.phone)} aria-label={`Call ${lead.name}`} className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-brand-midnight hover:bg-brand-midnight hover:text-white"><Phone size={16} /></a>
              <a href={whatsappHref(lead.phone.replace(/\D/g, "").length === 10 ? `91${lead.phone}` : lead.phone, `Hello ${lead.name}, thank you for your enquiry with Clear Span Events.`)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${lead.name}`} className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700 hover:bg-green-600 hover:text-white"><MessageCircle size={16} /></a>
              <label className="relative"><span className="sr-only">Status for {lead.name}</span>
                <select value={lead.status} onChange={event => update(lead.id, { status: event.target.value as LeadStatus })} className={`h-10 cursor-pointer appearance-none rounded-xl pl-3 pr-8 text-sm font-semibold ring-1 focus:outline-none focus:ring-2 ${status.tone}`}>
                  {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <ChevronDown size={14} aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </label>
              <button type="button" onClick={() => setOpenId(open ? null : lead.id)} aria-label={open ? "Hide details" : "Show details"} className="hidden h-10 w-10 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 sm:grid"><ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} /></button>
            </div>
          </div>

          {open && <div className="border-t border-slate-100 bg-slate-50/60 p-4 sm:p-5">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex items-center gap-2"><Phone size={15} className="text-slate-400" aria-hidden="true" /><dt className="sr-only">Phone</dt><dd><a href={telHref(lead.phone)} className="font-semibold text-brand-midnight">{lead.phone}</a></dd></div>
              <div className="flex items-center gap-2"><Mail size={15} className="text-slate-400" aria-hidden="true" /><dt className="sr-only">Email</dt><dd className="break-all">{lead.email ? <a href={`mailto:${lead.email}`} className="text-brand-midnight">{lead.email}</a> : <span className="text-slate-400">No email</span>}</dd></div>
              <div className="flex items-center gap-2"><MapPin size={15} className="text-slate-400" aria-hidden="true" /><dt className="sr-only">City</dt><dd>{lead.city}</dd></div>
              <div className="flex items-center gap-2"><CalendarDays size={15} className="text-slate-400" aria-hidden="true" /><dt className="sr-only">Dates</dt><dd>{dates}</dd></div>
              <div className="flex items-center gap-2"><Users size={15} className="text-slate-400" aria-hidden="true" /><dt className="sr-only">Guests</dt><dd>{lead.guests ? `${lead.guests} guests` : <span className="text-slate-400">Guests not given</span>}</dd></div>
              <div><dt className="text-xs font-semibold text-slate-500">Structure</dt><dd>{lead.structureSize || <span className="text-slate-400">Not sure</span>}</dd></div>
              {lead.addOns.length > 0 && <div className="sm:col-span-2 lg:col-span-3"><dt className="text-xs font-semibold text-slate-500">Add-ons</dt><dd className="mt-1 flex flex-wrap gap-1.5">{lead.addOns.map(item => <span key={item} className="rounded-full bg-white px-2.5 py-1 text-xs ring-1 ring-slate-200">{item}</span>)}</dd></div>}
              {lead.shortlist && <div className="sm:col-span-2 lg:col-span-3"><dt className="text-xs font-semibold text-slate-500">Shortlisted items</dt><dd className="mt-1">{lead.shortlist}</dd></div>}
              {lead.message && <div className="sm:col-span-2 lg:col-span-3"><dt className="text-xs font-semibold text-slate-500">Message</dt><dd className="mt-1 whitespace-pre-line">{lead.message}</dd></div>}
              {lead.page && <div className="sm:col-span-2 lg:col-span-3"><dt className="text-xs font-semibold text-slate-500">Sent from page</dt><dd>{lead.page}</dd></div>}
            </dl>
            <label className="mt-4 block"><span className="text-xs font-semibold text-slate-500">Internal note (only admins see this)</span>
              <textarea defaultValue={lead.note} rows={2} onBlur={event => { if (event.target.value !== lead.note) update(lead.id, { note: event.target.value }); }} placeholder="e.g. Called on Monday, site visit planned…" className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-3 text-base focus:border-brand-navy focus:outline-none focus:ring-4 focus:ring-brand-navy/10 sm:text-sm" />
            </label>
            <div className="mt-3 flex justify-end"><button type="button" onClick={() => remove(lead)} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"><Trash2 size={15} aria-hidden="true" /> Delete lead</button></div>
          </div>}
        </li>;
      })}
    </ul>

    {message && <p role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-brand-midnight px-4 py-2.5 text-sm font-semibold text-white shadow-lg">{message}</p>}
  </div>;
}
