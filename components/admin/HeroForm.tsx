"use client";
import { ImagePlus, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { heroImageSrc } from "@/lib/settings";
import type { HeroSettings } from "@/lib/settings";
import { compressImage } from "./compressImage";
import { adminInput } from "./LoginForm";
import { AdminCard, SaveBar } from "./SettingsForm";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className="block">
    <span className="mb-1 block text-xs font-semibold text-slate-500">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-slate-400">{hint}</span>}
  </label>;
}

export default function HeroForm({ initial }: { initial: HeroSettings }) {
  const [hero, setHero] = useState(initial);
  const [file, setFile] = useState<Blob | null>(null);
  const [preview, setPreview] = useState(heroImageSrc(initial.imageVersion));
  const [resetImage, setResetImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => { if (preview.startsWith("blob:")) URL.revokeObjectURL(preview); }, [preview]);

  const set = <K extends keyof HeroSettings>(key: K, value: HeroSettings[K]) => setHero(h => ({ ...h, [key]: value }));
  const setStat = (index: number, key: "value" | "label", value: string) => setHero(h => ({ ...h, stats: h.stats.map((s, i) => i === index ? { ...s, [key]: value } : s) }));
  const usingDefaultImage = resetImage || (!file && !hero.imageVersion);

  async function pick(selected: File | undefined) {
    if (!selected) return;
    if (!/^image\/(jpeg|png|webp)$/.test(selected.type)) { setStatus({ ok: false, text: "Please choose a JPG, PNG or WebP image." }); return; }
    // Hero fills the whole screen, so keep it sharper than the popup (2400px).
    const blob = await compressImage(selected, 2400, .85).catch(() => selected);
    if (blob.size > 4 * 1024 * 1024) { setStatus({ ok: false, text: "This image is too large even after resizing. Try a smaller photo." }); return; }
    setFile(blob); setResetImage(false); setPreview(URL.createObjectURL(blob)); setStatus(null);
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true); setStatus(null);
    const data = new FormData();
    data.set("data", JSON.stringify(hero)); // the server decides imageVersion itself
    if (file) data.set("image", new File([file], "hero.webp", { type: file.type || "image/webp" }));
    if (resetImage) data.set("resetImage", "true");
    const response = await fetch("/api/admin/hero", { method: "PUT", body: data }).catch(() => null);
    setSaving(false);
    const result = await response?.json().catch(() => ({})) as { settings?: HeroSettings; error?: string } | undefined;
    if (!response?.ok || !result?.settings) { setStatus({ ok: false, text: result?.error || "Could not save. Please try again." }); return; }
    setHero(result.settings); setFile(null); setResetImage(false);
    setPreview(heroImageSrc(result.settings.imageVersion));
    setStatus({ ok: true, text: "Saved — the home page now shows the new hero." });
  }

  return <form onSubmit={save} className="max-w-3xl">
    <h1 className="font-display text-3xl text-brand-midnight">Hero section</h1>
    <p className="mt-1 text-sm text-slate-500">The big banner at the top of the home page: background photo, heading, text, buttons and numbers.</p>

    <div className="mt-6 space-y-5">
      <AdminCard title="Background image" hint="Wide landscape photos work best (e.g. 2400 × 1350). The left side is darkened so the text stays readable. Large photos are resized automatically.">
        <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Hero background preview" className="aspect-[16/9] w-full object-cover object-[60%_center]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,24,50,.9)_0%,rgba(4,24,50,.6)_40%,transparent_80%)]" />
          <div className="absolute inset-y-0 left-0 flex max-w-[60%] flex-col justify-center p-5 text-white">
            <p className="font-display text-lg leading-tight sm:text-2xl">{hero.titleMain} {hero.titleHighlight && <span className="italic text-brand-amber">{hero.titleHighlight}</span>}</p>
          </div>
          {usingDefaultImage && <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-600">Default image</span>}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => input.current?.click()} className="btn-outline min-h-[42px] px-4"><ImagePlus size={16} aria-hidden="true" /> {usingDefaultImage ? "Upload image" : "Replace image"}</button>
          {!usingDefaultImage && <button type="button" onClick={() => { setFile(null); setResetImage(true); setPreview(heroImageSrc(0)); }} className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100"><RotateCcw size={16} aria-hidden="true" /> Use default image</button>}
        </div>
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} onChange={event => { pick(event.target.files?.[0]); event.target.value = ""; }} />
        <div className="mt-4"><Field label="Describe the image (for accessibility, optional)"><input value={hero.imageAlt} onChange={event => set("imageAlt", event.target.value)} placeholder="e.g. White German marquee set up for a wedding at night" className={adminInput} /></Field></div>
      </AdminCard>

      <AdminCard title="Text">
        <div className="space-y-4">
          <Field label="Small badge above the heading"><input value={hero.badge} onChange={event => set("badge", event.target.value)} maxLength={100} required className={adminInput} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Heading"><input value={hero.titleMain} onChange={event => set("titleMain", event.target.value)} maxLength={80} required className={adminInput} /></Field>
            <Field label="Heading — highlighted part" hint="Shown in gold italic after the heading. Leave empty for none."><input value={hero.titleHighlight} onChange={event => set("titleHighlight", event.target.value)} maxLength={80} className={adminInput} /></Field>
          </div>
          <Field label="Description"><textarea value={hero.description} onChange={event => set("description", event.target.value)} maxLength={400} required rows={3} className={`${adminInput} h-auto py-3`} /></Field>
        </div>
      </AdminCard>

      <AdminCard title="Buttons" hint="The first button always opens the quote form.">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Main button text"><input value={hero.primaryButton} onChange={event => set("primaryButton", event.target.value)} maxLength={30} required className={adminInput} /></Field>
          <Field label="Second button text" hint="Leave empty to hide it."><input value={hero.secondaryButton} onChange={event => set("secondaryButton", event.target.value)} maxLength={30} className={adminInput} /></Field>
          <Field label="Second button link"><input value={hero.secondaryLink} onChange={event => set("secondaryLink", event.target.value)} placeholder="/projects" pattern="(https?://|/|tel:|mailto:|#).*" title="Start with /, https://, tel: or mailto:" className={adminInput} /></Field>
        </div>
      </AdminCard>

      <AdminCard title="Numbers strip" hint="The four boxes at the bottom of the hero. Numbers at the start (like 15+) count up when the page opens.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {hero.stats.map((stat, index) => <li key={index} className="grid grid-cols-[1fr_1.3fr] gap-2 rounded-xl bg-slate-50 p-3">
            <Field label={`Number ${index + 1}`}><input value={stat.value} onChange={event => setStat(index, "value", event.target.value)} maxLength={20} required placeholder="15+" className={adminInput} /></Field>
            <Field label="Label"><input value={stat.label} onChange={event => setStat(index, "label", event.target.value)} maxLength={30} required placeholder="Years" className={adminInput} /></Field>
          </li>)}
        </ul>
      </AdminCard>
    </div>
    <SaveBar saving={saving} status={status} />
  </form>;
}
