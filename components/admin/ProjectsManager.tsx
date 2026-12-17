"use client";
import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpToLine, Check, Eye, EyeOff, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { HOME_PROJECTS } from "@/lib/projects";
import type { ProjectItem, ProjectsState, ProjectsValue } from "@/lib/projects";
import { adminInput } from "./LoginForm";
import ProjectEditor from "./ProjectEditor";
import { AdminCard } from "./SettingsForm";

const iconButton = "grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-brand-midnight disabled:opacity-30 disabled:hover:bg-transparent";
const move = <T,>(list: T[], from: number, to: number) => { const next = [...list]; next.splice(to, 0, ...next.splice(from, 1)); return next; };
const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

const blankProject = (group: string): ProjectItem => ({ id: crypto.randomUUID(), title: "", category: "", group, location: "", summary: "", hidden: false, photos: [] });

export default function ProjectsManager({ initial }: { initial: ProjectsState }) {
  const router = useRouter();
  const [state, setState] = useState(initial);
  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const { projects, categories } = state;
  const homeIds = new Set(projects.filter(item => !item.hidden).slice(0, HOME_PROJECTS).map(item => item.id));

  /** Every change is saved straight away. Returns an error message, or null when saved. */
  async function commit(change: Partial<ProjectsValue>, done: string): Promise<string | null> {
    setSaving(true); setStatus(null);
    const response = await fetch("/api/admin/projects", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projects, categories, ...change, rev: state.rev }) }).catch(() => null);
    const result = await response?.json().catch(() => null) as { state?: ProjectsState; error?: string } | null | undefined;
    setSaving(false);
    if (!response?.ok || !result?.state) {
      const error = result?.error || "Could not save. Please check your internet and try again.";
      setStatus({ ok: false, text: error });
      return error;
    }
    setState(result.state);
    router.refresh(); // drops the browser's saved copy of this page, so coming back to it shows the latest list
    setStatus({ ok: true, text: done });
    return null;
  }

  async function saveProject(project: ProjectItem) {
    const exists = projects.some(item => item.id === project.id);
    const error = await commit({ projects: exists ? projects.map(item => item.id === project.id ? project : item) : [project, ...projects] }, `“${project.title}” saved — the website now shows it.`);
    if (!error) { setEditing(null); window.scrollTo({ top: 0 }); }
    return error;
  }

  function remove(project: ProjectItem) {
    if (!window.confirm(`Delete “${project.title}” and its photos? This cannot be undone.\n\nTo only take it off the website, use the eye button instead.`)) return;
    commit({ projects: projects.filter(item => item.id !== project.id) }, `“${project.title}” deleted.`);
  }

  if (editing) return <ProjectEditor key={editing.id} initial={editing} isNew={!projects.some(item => item.id === editing.id)} categories={categories} onSave={saveProject} onCancel={() => { setEditing(null); setStatus(null); }} />;

  return <div className="max-w-4xl">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl text-brand-midnight">Projects</h1>
        <p className="mt-1 max-w-xl text-sm text-slate-500">The project gallery on the website. The first {HOME_PROJECTS} visible projects also show on the home page. Changes go live as soon as you make them.</p>
      </div>
      <button type="button" disabled={saving} onClick={() => { setStatus(null); setEditing(blankProject(categories[0] ?? "")); }} className="btn-primary min-h-[44px] px-5"><Plus size={17} aria-hidden="true" /> Add project</button>
    </div>

    <p role="status" aria-live="polite" className={`mt-4 flex min-h-[24px] items-center gap-2 text-sm font-semibold ${saving ? "text-slate-500" : status?.ok ? "text-green-700" : "text-red-600"}`}>
      {saving ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Saving…</> : status && <>{status.ok && <Check size={16} aria-hidden="true" />}{status.text}</>}
    </p>

    <ul className="mt-2 divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
      {projects.map((project, index) => <li key={project.id} className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:p-4">
        <button type="button" disabled={saving} onClick={() => { setStatus(null); setEditing(project); }} className={`flex min-w-0 flex-1 items-center gap-3.5 text-left ${project.hidden ? "opacity-50" : ""}`}>
          <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100"><Image src={project.photos[0].src} alt="" fill sizes="96px" className="object-cover" /></span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-brand-midnight">{project.title}</span>
            <span className="mt-0.5 block truncate text-xs text-slate-500">{[project.group, project.location, `${project.photos.length} ${project.photos.length === 1 ? "photo" : "photos"}`].filter(Boolean).join(" · ")}</span>
            <span className="mt-1.5 flex gap-1.5 text-[11px] font-bold">
              {homeIds.has(project.id) && <span className="rounded-full bg-brand-orange/10 px-2 py-0.5 text-brand-orange">Home page</span>}
              {project.hidden && <span className="rounded-full bg-slate-200 px-2 py-0.5 text-slate-600">Hidden</span>}
            </span>
          </span>
        </button>
        <div className="flex flex-wrap items-center">
          <button type="button" disabled={saving || index === 0} onClick={() => commit({ projects: move(projects, index, 0) }, "Order saved.")} aria-label={`Move ${project.title} to the top`} title="Move to top" className={iconButton}><ArrowUpToLine size={17} /></button>
          <button type="button" disabled={saving || index === 0} onClick={() => commit({ projects: move(projects, index, index - 1) }, "Order saved.")} aria-label={`Move ${project.title} up`} title="Move up" className={iconButton}><ArrowUp size={17} /></button>
          <button type="button" disabled={saving || index === projects.length - 1} onClick={() => commit({ projects: move(projects, index, index + 1) }, "Order saved.")} aria-label={`Move ${project.title} down`} title="Move down" className={iconButton}><ArrowDown size={17} /></button>
          <button type="button" disabled={saving} onClick={() => commit({ projects: projects.map(item => item.id === project.id ? { ...item, hidden: !item.hidden } : item) }, project.hidden ? `“${project.title}” is on the website again.` : `“${project.title}” is hidden from the website.`)} aria-label={project.hidden ? `Show ${project.title} on the website` : `Hide ${project.title} from the website`} title={project.hidden ? "Show on website" : "Hide from website"} className={iconButton}>{project.hidden ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          <button type="button" disabled={saving} onClick={() => { setStatus(null); setEditing(project); }} aria-label={`Edit ${project.title}`} title="Edit" className={iconButton}><Pencil size={16} /></button>
          <button type="button" disabled={saving} onClick={() => remove(project)} aria-label={`Delete ${project.title}`} title="Delete" className={`${iconButton} hover:!bg-red-50 hover:!text-red-600`}><Trash2 size={17} /></button>
        </div>
      </li>)}
      {!projects.length && <li className="p-10 text-center text-sm text-slate-500">No projects yet. Use “Add project” to create the first one.</li>}
    </ul>

    <div className="mt-6"><Tabs projects={projects} categories={categories} saving={saving} commit={commit} /></div>
    <p className="mt-4 text-xs text-slate-500">{state.usage.count} uploaded {state.usage.count === 1 ? "photo" : "photos"} in the database, using {(state.usage.bytes / 1048576).toFixed(1)} MB. Space from deleted photos is freed on a later save.</p>
  </div>;
}

function Tabs({ projects, categories, saving, commit }: ProjectsValue & { saving: boolean; commit: (change: Partial<ProjectsValue>, done: string) => Promise<string | null> }) {
  const [name, setName] = useState("");
  const [renaming, setRenaming] = useState<{ from: string; to: string } | null>(null);
  const [problem, setProblem] = useState("");

  const taken = (value: string, except?: string) => sameName(value, "All") || categories.some(item => item !== except && sameName(item, value));

  async function add(event: FormEvent) {
    event.preventDefault();
    const value = name.trim();
    if (!value) return;
    if (taken(value)) { setProblem(`There is already a tab called “${value}”.`); return; }
    setProblem("");
    if (!await commit({ categories: [...categories, value] }, `Tab “${value}” added. It shows on the website once it has a project.`)) setName("");
  }

  async function rename(event: FormEvent) {
    event.preventDefault();
    if (!renaming) return;
    const { from } = renaming, to = renaming.to.trim();
    if (!to || to === from) { setRenaming(null); return; }
    if (taken(to, from)) { setProblem(`There is already a tab called “${to}”.`); return; }
    setProblem("");
    const error = await commit({
      categories: categories.map(item => item === from ? to : item),
      projects: projects.map(item => item.group === from ? { ...item, group: to } : item)
    }, `Tab renamed to “${to}”.`);
    if (!error) setRenaming(null);
  }

  return <AdminCard title="Tabs" hint="The filter buttons above the gallery, in this order. A tab with no visible projects stays hidden on the website.">
    <ul className="divide-y divide-slate-100">
      {categories.map((category, index) => {
        const count = projects.filter(item => item.group === category).length;
        return <li key={category} className="flex min-h-[52px] items-center gap-1 py-1">
          {renaming?.from === category
            ? <form onSubmit={rename} className="flex flex-1 items-center gap-1">
              <input autoFocus value={renaming.to} onChange={event => setRenaming({ from: category, to: event.target.value })} maxLength={40} aria-label={`New name for ${category}`} className={adminInput} />
              <button type="submit" disabled={saving} aria-label="Save name" title="Save" className={iconButton}><Check size={17} /></button>
              <button type="button" onClick={() => { setRenaming(null); setProblem(""); }} aria-label="Cancel" title="Cancel" className={iconButton}><X size={17} /></button>
            </form>
            : <>
              <span className="min-w-0 flex-1 text-sm"><span className="font-semibold text-brand-midnight">{category}</span> <span className="text-slate-400">({count})</span></span>
              <button type="button" disabled={saving || index === 0} onClick={() => commit({ categories: move(categories, index, index - 1) }, "Tab order saved.")} aria-label={`Move tab ${category} up`} title="Move up" className={iconButton}><ArrowUp size={16} /></button>
              <button type="button" disabled={saving || index === categories.length - 1} onClick={() => commit({ categories: move(categories, index, index + 1) }, "Tab order saved.")} aria-label={`Move tab ${category} down`} title="Move down" className={iconButton}><ArrowDown size={16} /></button>
              <button type="button" disabled={saving} onClick={() => { setProblem(""); setRenaming({ from: category, to: category }); }} aria-label={`Rename tab ${category}`} title="Rename" className={iconButton}><Pencil size={15} /></button>
              <button type="button" disabled={saving || count > 0} onClick={() => commit({ categories: categories.filter(item => item !== category) }, `Tab “${category}” deleted.`)} aria-label={`Delete tab ${category}`} title={count ? "Move its projects to another tab first" : "Delete"} className={iconButton}><Trash2 size={16} /></button>
            </>}
        </li>;
      })}
    </ul>
    <form onSubmit={add} className="mt-4 flex gap-2">
      <input value={name} onChange={event => setName(event.target.value)} maxLength={40} placeholder="New tab name, e.g. Exhibitions" aria-label="New tab name" className={adminInput} />
      <button type="submit" disabled={saving || !name.trim()} className="btn-outline min-h-[44px] shrink-0 px-4 disabled:opacity-50"><Plus size={16} aria-hidden="true" /> Add tab</button>
    </form>
    {problem && <p role="alert" className="mt-2 text-sm font-semibold text-red-600">{problem}</p>}
  </AdminCard>;
}
