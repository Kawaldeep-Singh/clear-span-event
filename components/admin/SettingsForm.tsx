"use client";
import { CheckCircle2, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { SiteSettings } from "@/lib/settings";
import { adminInput } from "./LoginForm";

export function AdminCard({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
    <h2 className="font-semibold text-brand-midnight">{title}</h2>
    {hint && <p className="mt-0.5 text-sm text-slate-500">{hint}</p>}
    <div className="mt-4">{children}</div>
  </section>;
}

export function SaveBar({ saving, status }: { saving: boolean; status: { ok: boolean; text: string } | null }) {
  return <div className="sticky bottom-0 -mx-4 mt-6 flex items-center justify-end gap-4 border-t border-slate-200 bg-[#F4F6F9]/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:bg-white sm:px-5">
    {status && <p role="status" className={`mr-auto flex items-center gap-2 text-sm font-semibold ${status.ok ? "text-green-700" : "text-red-600"}`}>{status.ok && <CheckCircle2 size={16} aria-hidden="true" />}{status.text}</p>}
    <button type="submit" disabled={saving} className="btn-primary min-h-[44px] px-6 disabled:opacity-80">{saving ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Save size={16} aria-hidden="true" />} Save changes</button>
  </div>;
}

export default function SettingsForm({ initial }: { initial: SiteSettings }) {
  const [settings, setSettings] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const setPhone = (index: number, key: "name" | "phone" | "email", value: string) => setSettings(s => ({ ...s, phones: s.phones.map((p, i) => i === index ? { ...p, [key]: value } : p) }));

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true); setStatus(null);
    const response = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(settings) }).catch(() => null);
    setSaving(false);
    if (!response?.ok) { setStatus({ ok: false, text: "Could not save. Please try again." }); return; }
    const result = await response.json() as { settings: SiteSettings };
    setSettings(result.settings);
    setStatus({ ok: true, text: "Saved — the website now shows these details." });
  }

  return <form onSubmit={save} className="max-w-3xl">
    <h1 className="font-display text-3xl text-brand-midnight">Contact details</h1>
    <p className="mt-1 text-sm text-slate-500">These show in the header buttons, contact section, footer and the floating Call / WhatsApp buttons.</p>

    <div className="mt-6 space-y-5">
      <AdminCard title="Main phone number" hint="Used for every Call button across the website.">
        <input aria-label="Main phone number" value={settings.mainPhone} onChange={event => setSettings(s => ({ ...s, mainPhone: event.target.value }))} required inputMode="tel" pattern="[0-9+() \-]{8,}" placeholder="+91 74284 33317" className={`${adminInput} max-w-xs`} />
      </AdminCard>

      <AdminCard title="Contact people" hint="Shown with their names in the contact section and footer.">
        <ul className="space-y-3">
          {settings.phones.map((person, index) => <li key={index} className="grid gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-[1fr_1fr_1.4fr_auto] sm:items-end sm:bg-transparent sm:p-0">
            <label><span className="mb-1 block text-xs font-semibold text-slate-500">Name</span><input value={person.name} onChange={event => setPhone(index, "name", event.target.value)} placeholder="Contact person" className={adminInput} /></label>
            <label><span className="mb-1 block text-xs font-semibold text-slate-500">Phone</span><input value={person.phone} onChange={event => setPhone(index, "phone", event.target.value)} required inputMode="tel" pattern="[0-9+() \-]{8,}" placeholder="+91 98765 43210" className={adminInput} /></label>
            <label><span className="mb-1 block text-xs font-semibold text-slate-500">Email (optional)</span><input type="email" value={person.email} onChange={event => setPhone(index, "email", event.target.value)} placeholder="name@clearspanevents.com" className={adminInput} /></label>
            <button type="button" disabled={settings.phones.length === 1} onClick={() => setSettings(s => ({ ...s, phones: s.phones.filter((_, i) => i !== index) }))} aria-label={`Remove ${person.name || "this number"}`} className="grid h-11 w-11 place-items-center justify-self-end rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30 disabled:hover:bg-transparent"><Trash2 size={17} /></button>
          </li>)}
        </ul>
        {settings.phones.length < 5 && <button type="button" onClick={() => setSettings(s => ({ ...s, phones: [...s.phones, { name: "", phone: "", email: "" }] }))} className="mt-3 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand-navy hover:bg-slate-100"><Plus size={16} aria-hidden="true" /> Add number</button>}
      </AdminCard>

      <AdminCard title="WhatsApp" hint="Every WhatsApp button opens a chat with this number. Number with country code, e.g. 917428433317 (91 for India).">
        <input value={settings.whatsapp} onChange={event => setSettings(s => ({ ...s, whatsapp: event.target.value }))} required inputMode="numeric" pattern="[0-9 +]{10,}" placeholder="917428433317" className={`${adminInput} max-w-xs`} />
      </AdminCard>

      <AdminCard title="Email & address">
        <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-500">Email</span><input type="email" value={settings.email} onChange={event => setSettings(s => ({ ...s, email: event.target.value }))} required className={adminInput} /></label>
        <label className="mt-4 block"><span className="mb-1 block text-xs font-semibold text-slate-500">Corporate office address</span><textarea value={settings.corporateAddress} onChange={event => setSettings(s => ({ ...s, corporateAddress: event.target.value }))} rows={3} className={`${adminInput} h-auto py-3`} /></label>
        <label className="mt-4 block"><span className="mb-1 block text-xs font-semibold text-slate-500">Delhi office address</span><textarea value={settings.address} onChange={event => setSettings(s => ({ ...s, address: event.target.value }))} required rows={3} className={`${adminInput} h-auto py-3`} /></label>
      </AdminCard>
    </div>
    <SaveBar saving={saving} status={status} />
  </form>;
}
