"use client";
import { Eye, ImagePlus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import PopupDialog from "../PopupDialog";
import type { FormEvent } from "react";
import { popupImageSrc } from "@/lib/settings";
import type { PopupFrequency, PopupSettings } from "@/lib/settings";
import { compressImage } from "./compressImage";
import { adminInput } from "./LoginForm";
import { AdminCard, SaveBar } from "./SettingsForm";

const FREQUENCIES: { value: PopupFrequency; label: string; hint: string }[] = [
  { value: "session", label: "Once per visit", hint: "Shows again when the visitor comes back another time" },
  { value: "daily", label: "Once a day", hint: "At most once every 24 hours per visitor" },
  { value: "always", label: "Every page load", hint: "Shows each time a page opens" }
];

// <input type="datetime-local"> works in local time; the server stores ISO (UTC).
const toLocalInput = (iso: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
const toIso = (local: string) => local ? new Date(local).toISOString() : "";

export default function PopupForm({ initial }: { initial: PopupSettings }) {
  const [popup, setPopup] = useState(initial);
  const [startAt, setStartAt] = useState(toLocalInput(initial.startAt));
  const [endAt, setEndAt] = useState(toLocalInput(initial.endAt));
  const [file, setFile] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(initial.imageVersion ? popupImageSrc(initial.imageVersion) : null);
  const [removeImage, setRemoveImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const closePreview = useCallback(() => setPreviewOpen(false), []);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => { if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview); }, [preview]);

  async function pick(selected: File | undefined) {
    if (!selected) return;
    if (!/^image\/(jpeg|png|webp)$/.test(selected.type)) { setStatus({ ok: false, text: "Please choose a JPG, PNG or WebP image." }); return; }
    const blob = await compressImage(selected).catch(() => selected);
    setFile(blob); setRemoveImage(false); setPreview(URL.createObjectURL(blob)); setStatus(null);
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (startAt && endAt && new Date(endAt) <= new Date(startAt)) { setStatus({ ok: false, text: "End time must be after the start time." }); return; }
    setSaving(true); setStatus(null);
    const data = new FormData();
    data.set("enabled", String(popup.enabled));
    data.set("alt", popup.alt); data.set("title", popup.title); data.set("message", popup.message); data.set("link", popup.link); data.set("buttonText", popup.buttonText);
    data.set("delaySeconds", String(popup.delaySeconds)); data.set("frequency", popup.frequency);
    data.set("startAt", toIso(startAt)); data.set("endAt", toIso(endAt));
    if (file) data.set("image", new File([file], "popup.webp", { type: file.type || "image/webp" }));
    if (removeImage) data.set("removeImage", "true");
    const response = await fetch("/api/admin/popup", { method: "PUT", body: data }).catch(() => null);
    setSaving(false);
    const result = await response?.json().catch(() => ({})) as { settings?: PopupSettings; error?: string } | undefined;
    if (!response?.ok || !result?.settings) { setStatus({ ok: false, text: result?.error || "Could not save. Please try again." }); return; }
    setPopup(result.settings); setFile(null); setRemoveImage(false);
    setPreview(result.settings.imageVersion ? popupImageSrc(result.settings.imageVersion) : null);
    setStatus({ ok: true, text: result.settings.enabled ? "Saved — the popup is live on the website." : "Saved — the popup is turned off." });
  }

  const now = Date.now();
  const scheduleNote = !popup.enabled ? "Off" : startAt && new Date(startAt).getTime() > now ? "Scheduled — starts later" : endAt && new Date(endAt).getTime() < now ? "Ended — end time has passed" : "Live";

  return <form onSubmit={save} className="max-w-3xl">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="font-display text-3xl text-brand-midnight">Website popup</h1><p className="mt-1 text-sm text-slate-500">An image popup visitors see when the website opens—offers, announcements, festive greetings.</p></div>
      <div className="flex items-center gap-2">
        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ring-1 ${scheduleNote === "Live" ? "bg-green-50 text-green-700 ring-green-200" : "bg-slate-100 text-slate-600 ring-slate-200"}`}>{scheduleNote}</span>
        <button type="button" onClick={() => setPreviewOpen(true)} disabled={!preview} title={preview ? "See how visitors will see the popup" : "Add an image first"} className="btn-outline min-h-[40px] px-4 disabled:cursor-not-allowed disabled:opacity-50"><Eye size={16} aria-hidden="true" /> Preview</button>
      </div>
    </div>
    <p className="mt-2 text-xs text-slate-400">Preview shows your current changes, even before saving.</p>

    <div className="mt-6 space-y-5">
      <AdminCard title="Show popup">
        <label className="flex cursor-pointer items-center justify-between gap-4">
          <span className="text-sm text-slate-600">Turn the popup on or off for all visitors.</span>
          <span className="relative inline-flex">
            <input type="checkbox" checked={popup.enabled} onChange={event => setPopup(p => ({ ...p, enabled: event.target.checked }))} className="peer sr-only" />
            <span className="h-7 w-12 rounded-full bg-slate-300 transition peer-checked:bg-green-500 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-navy/20" />
            <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
          </span>
        </label>
      </AdminCard>

      <AdminCard title="Image" hint="Square or portrait images work best (e.g. 1080 × 1080 or 1080 × 1350). Large photos are resized automatically.">
        {preview
          ? <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Popup preview" className="max-h-72 w-full rounded-xl object-contain ring-1 ring-slate-200 sm:w-64" />
              <div className="flex gap-2 sm:flex-col">
                <button type="button" onClick={() => input.current?.click()} className="btn-outline min-h-[42px] px-4"><ImagePlus size={16} aria-hidden="true" /> Replace</button>
                <button type="button" onClick={() => { setFile(null); setPreview(null); setRemoveImage(true); setPopup(p => ({ ...p, enabled: false })); }} className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-red-600 hover:bg-red-50"><Trash2 size={16} aria-hidden="true" /> Remove</button>
              </div>
            </div>
          : <button type="button" onClick={() => input.current?.click()} className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-6 py-10 text-slate-500 transition hover:border-brand-navy hover:bg-slate-50 hover:text-brand-navy">
              <ImagePlus size={28} aria-hidden="true" /><span className="text-sm font-semibold">Choose an image</span><span className="text-xs">JPG, PNG or WebP</span>
            </button>}
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} onChange={event => { pick(event.target.files?.[0]); event.target.value = ""; }} />
        <label className="mt-4 block"><span className="mb-1 block text-xs font-semibold text-slate-500">Describe the image (for accessibility)</span><input value={popup.alt} onChange={event => setPopup(p => ({ ...p, alt: event.target.value }))} placeholder="e.g. Diwali offer: 10% off marquee bookings" className={adminInput} /></label>
      </AdminCard>

      <AdminCard title="Text (optional)" hint="Shown under the image. Leave empty for an image-only popup.">
        <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-500">Heading</span><input value={popup.title} onChange={event => setPopup(p => ({ ...p, title: event.target.value }))} maxLength={80} placeholder="e.g. Diwali offer — 10% off" className={adminInput} /></label>
        <label className="mt-4 block"><span className="mb-1 flex justify-between text-xs font-semibold text-slate-500"><span>Message</span><span className="font-normal text-slate-400">{popup.message.length}/300</span></span><textarea value={popup.message} onChange={event => setPopup(p => ({ ...p, message: event.target.value }))} maxLength={300} rows={3} placeholder="e.g. Book any marquee before 31 October and save 10%. Call us to know more." className={`${adminInput} h-auto py-3`} /></label>
      </AdminCard>

      <AdminCard title="Timing" hint="When the popup appears and for how long the campaign runs.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label><span className="mb-1 block text-xs font-semibold text-slate-500">Show after (seconds)</span><input type="number" min={0} max={120} value={popup.delaySeconds} onChange={event => setPopup(p => ({ ...p, delaySeconds: Number(event.target.value) }))} className={adminInput} /><span className="mt-1 block text-xs text-slate-400">0 = as soon as the page opens</span></label>
          <label><span className="mb-1 block text-xs font-semibold text-slate-500">How often</span>
            <select value={popup.frequency} onChange={event => setPopup(p => ({ ...p, frequency: event.target.value as PopupFrequency }))} className={adminInput}>{FREQUENCIES.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}</select>
            <span className="mt-1 block text-xs text-slate-400">{FREQUENCIES.find(f => f.value === popup.frequency)?.hint}</span>
          </label>
          <label><span className="mb-1 block text-xs font-semibold text-slate-500">Start showing from (optional)</span><input type="datetime-local" value={startAt} onChange={event => setStartAt(event.target.value)} className={adminInput} /></label>
          <label><span className="mb-1 block text-xs font-semibold text-slate-500">Stop showing after (optional)</span><input type="datetime-local" value={endAt} onChange={event => setEndAt(event.target.value)} className={adminInput} /></label>
        </div>
        <p className="mt-3 text-xs text-slate-400">Leave both dates empty to keep the popup running until you turn it off.</p>
      </AdminCard>

      <AdminCard title="Button (optional)" hint="Add a link, e.g. /contact or a WhatsApp link. With button text, a button shows under the image; without it, the image itself is clickable.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label><span className="mb-1 block text-xs font-semibold text-slate-500">Link</span><input value={popup.link} onChange={event => setPopup(p => ({ ...p, link: event.target.value }))} placeholder="/contact" className={adminInput} /></label>
          <label><span className="mb-1 block text-xs font-semibold text-slate-500">Button text</span><input value={popup.buttonText} onChange={event => setPopup(p => ({ ...p, buttonText: event.target.value }))} placeholder="Get a quote" className={adminInput} /></label>
        </div>
      </AdminCard>
    </div>
    <SaveBar saving={saving} status={status} />
    <PopupDialog popup={popup} imageSrc={preview} open={previewOpen} onClose={closePreview} preview />
  </form>;
}
