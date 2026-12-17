"use client";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Save, Star, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { MAX_PHOTO_BYTES, MAX_PHOTOS } from "@/lib/projects";
import type { ProjectItem } from "@/lib/projects";
import { compressImage } from "./compressImage";
import { adminInput } from "./LoginForm";
import { AdminCard } from "./SettingsForm";

/** `file` is set until the photo has been uploaded; `src` is then a local preview address. */
type DraftPhoto = { key: string; src: string; alt: string; file?: Blob };
const NEW_TAB = "__new__";
const photoButton = "grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-brand-midnight disabled:opacity-30 disabled:hover:bg-transparent";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className="block">
    <span className="mb-1 block text-xs font-semibold text-slate-500">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-slate-400">{hint}</span>}
  </label>;
}

type Props = { initial: ProjectItem; isNew: boolean; categories: string[]; onSave: (project: ProjectItem) => Promise<string | null>; onCancel: () => void };

export default function ProjectEditor({ initial, isNew, categories, onSave, onCancel }: Props) {
  const [project, setProject] = useState(initial);
  const [photos, setPhotos] = useState<DraftPhoto[]>(() => initial.photos.map(photo => ({ ...photo, key: photo.src })));
  const [tab, setTab] = useState(initial.group || NEW_TAB);
  const [newTab, setNewTab] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const previews = useRef<string[]>([]);

  useEffect(() => () => previews.current.forEach(url => URL.revokeObjectURL(url)), []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = <K extends keyof ProjectItem>(key: K, value: ProjectItem[K]) => { setProject(p => ({ ...p, [key]: value })); setDirty(true); };
  const changePhotos = (change: (list: DraftPhoto[]) => DraftPhoto[]) => { setPhotos(change); setDirty(true); };
  const movePhoto = (from: number, to: number) => changePhotos(list => { const next = [...list]; next.splice(to, 0, ...next.splice(from, 1)); return next; });

  async function pick(files: File[]) {
    if (!files.length) return;
    setError("");
    const room = MAX_PHOTOS - photos.length;
    const problems: string[] = [];
    if (files.length > room) problems.push(`A project can have up to ${MAX_PHOTOS} photos, so some were not added.`);
    const added: DraftPhoto[] = [];
    setBusy("Preparing photos…");
    for (const file of files.slice(0, Math.max(room, 0))) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { problems.push(`“${file.name}” is not a JPG, PNG or WebP photo.`); continue; }
      const blob = await compressImage(file, 2000, .84, true).catch(() => null);
      if (!blob) { problems.push(`“${file.name}” could not be opened.`); continue; }
      if (blob.size > MAX_PHOTO_BYTES) { problems.push(`“${file.name}” is too large even after resizing.`); continue; }
      const src = URL.createObjectURL(blob);
      previews.current.push(src);
      added.push({ key: src, src, alt: "", file: blob });
    }
    setBusy("");
    if (added.length) changePhotos(list => [...list, ...added]);
    if (problems.length) setError(problems.join(" "));
  }

  async function upload(file: Blob): Promise<{ src: string } | { error: string }> {
    const data = new FormData();
    data.set("image", new File([file], "photo", { type: file.type }));
    const response = await fetch("/api/admin/project-photos", { method: "POST", body: data }).catch(() => null);
    const result = await response?.json().catch(() => null) as { src?: string; error?: string } | null | undefined;
    return response?.ok && result?.src ? { src: result.src } : { error: result?.error || "A photo could not be uploaded. Please check your internet and try again." };
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    const group = (tab === NEW_TAB ? newTab : tab).trim();
    if (!project.title.trim()) { setError("Enter the project name."); return; }
    if (!group) { setError("Enter a name for the new tab."); return; }
    if (!photos.length) { setError("Add at least one photo."); return; }
    setError("");

    // One request per photo. Finished uploads are remembered, so trying again does not send them twice.
    const ready = [...photos];
    const waiting = ready.filter(photo => photo.file).length;
    let done = 0;
    for (let index = 0; index < ready.length; index++) {
      const photo = ready[index];
      if (!photo.file) continue;
      setBusy(`Uploading photo ${++done} of ${waiting}…`);
      const result = await upload(photo.file);
      if ("error" in result) { setPhotos(ready); setBusy(""); setError(result.error); return; }
      ready[index] = { key: photo.key, src: result.src, alt: photo.alt };
    }
    setPhotos(ready);
    setBusy("Saving…");
    const title = project.title.trim();
    const problem = await onSave({ ...project, title, group, photos: ready.map(({ src, alt }) => ({ src, alt: alt.trim() || title })) });
    if (problem) { setBusy(""); setError(problem); }
  }

  function cancel() {
    if (!dirty || window.confirm("Leave without saving your changes?")) onCancel();
  }

  return <form onSubmit={save} noValidate className="max-w-3xl">
    <button type="button" onClick={cancel} disabled={!!busy} className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-midnight"><ArrowLeft size={16} aria-hidden="true" /> All projects</button>
    <h1 className="mt-2 font-display text-3xl text-brand-midnight">{isNew ? "Add project" : "Edit project"}</h1>

    <fieldset disabled={!!busy} className="mt-6 min-w-0 space-y-5">
      <AdminCard title="Photos" hint={`The first photo is the cover. Add up to ${MAX_PHOTOS}; large photos are resized automatically. Wide photos fit the cards best.`}>
        {photos.length > 0 && <ul className="mb-4 grid gap-3 sm:grid-cols-2">
          {photos.map((photo, index) => <li key={photo.key} className={`overflow-hidden rounded-xl ring-1 ${index === 0 ? "ring-2 ring-brand-orange" : "ring-slate-200"}`}>
            <div className="relative aspect-[16/10] bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt || `Photo ${index + 1}`} className="h-full w-full object-cover" />
              {index === 0 && <span className="absolute left-2 top-2 rounded-full bg-brand-orange px-2.5 py-1 text-[11px] font-bold text-white">Cover</span>}
            </div>
            <div className="p-2">
              <input value={photo.alt} onChange={event => changePhotos(list => list.map(item => item.key === photo.key ? { ...item, alt: event.target.value } : item))} maxLength={200} placeholder="What does it show? (optional)" aria-label={`Description of photo ${index + 1}`} className={adminInput} />
              <div className="mt-1 flex items-center">
                <button type="button" disabled={index === 0} onClick={() => movePhoto(index, index - 1)} aria-label={`Move photo ${index + 1} earlier`} title="Move earlier" className={photoButton}><ArrowLeft size={16} /></button>
                <button type="button" disabled={index === photos.length - 1} onClick={() => movePhoto(index, index + 1)} aria-label={`Move photo ${index + 1} later`} title="Move later" className={photoButton}><ArrowRight size={16} /></button>
                {index > 0 && <button type="button" onClick={() => movePhoto(index, 0)} className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-brand-midnight"><Star size={14} aria-hidden="true" /> Make cover</button>}
                <button type="button" onClick={() => changePhotos(list => list.filter(item => item.key !== photo.key))} aria-label={`Remove photo ${index + 1}`} title="Remove" className={`${photoButton} ml-auto hover:!bg-red-50 hover:!text-red-600`}><X size={17} /></button>
              </div>
            </div>
          </li>)}
        </ul>}
        <button type="button" disabled={photos.length >= MAX_PHOTOS} onClick={() => input.current?.click()} className="btn-outline min-h-[44px] px-4 disabled:opacity-50"><ImagePlus size={16} aria-hidden="true" /> Add photos</button>
        <input ref={input} type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={event => { pick(Array.from(event.target.files ?? [])); event.target.value = ""; }} />
      </AdminCard>

      <AdminCard title="Details">
        <div className="space-y-4">
          <Field label="Project name"><input value={project.title} onChange={event => set("title", event.target.value)} maxLength={100} placeholder="e.g. Tata Tiago launch" className={adminInput} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Tab" hint="The filter button this project sits under.">
              <select value={tab} onChange={event => { setTab(event.target.value); setDirty(true); }} className={adminInput}>
                {categories.map(category => <option key={category} value={category}>{category}</option>)}
                <option value={NEW_TAB}>+ New tab…</option>
              </select>
            </Field>
            {tab === NEW_TAB && <Field label="New tab name"><input value={newTab} onChange={event => { setNewTab(event.target.value); setDirty(true); }} maxLength={40} placeholder="e.g. Exhibitions" className={adminInput} /></Field>}
            <Field label="Small label (optional)" hint="Shown above the name on the card."><input value={project.category} onChange={event => set("category", event.target.value)} maxLength={80} placeholder="e.g. Vehicle launch" className={adminInput} /></Field>
            <Field label="Location (optional)"><input value={project.location} onChange={event => set("location", event.target.value)} maxLength={80} placeholder="e.g. Gurugram" className={adminInput} /></Field>
          </div>
          <Field label="Description (optional)" hint="Shown on computers when the first photo is opened."><textarea value={project.summary} onChange={event => set("summary", event.target.value)} maxLength={600} rows={3} className={`${adminInput} h-auto py-3`} /></Field>
          <label className="flex items-center gap-3 text-sm font-semibold text-brand-midnight"><input type="checkbox" checked={!project.hidden} onChange={event => set("hidden", !event.target.checked)} className="h-5 w-5 accent-[#F26A10]" /> Show on the website</label>
        </div>
      </AdminCard>
    </fieldset>

    <div className="sticky bottom-0 -mx-4 mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 bg-[#F4F6F9]/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:bg-white sm:px-5">
      <p role="status" aria-live="polite" className={`mr-auto text-sm font-semibold ${busy ? "text-slate-500" : "text-red-600"}`}>{busy || error}</p>
      <button type="button" onClick={cancel} disabled={!!busy} className="min-h-[44px] rounded-full px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50">Cancel</button>
      <button type="submit" disabled={!!busy} className="btn-primary min-h-[44px] px-6 disabled:opacity-80">{busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Save size={16} aria-hidden="true" />} Save project</button>
    </div>
  </form>;
}
