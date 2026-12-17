import ProjectsManager from "@/components/admin/ProjectsManager";
import { getProjectsState } from "@/lib/projects-server";

export const dynamic = "force-dynamic";

export default async function ProjectsAdminPage() {
  const state = await getProjectsState().catch(error => { console.error("[projects] admin load failed:", (error as Error).message); return null; });
  if (!state) return <div className="max-w-xl rounded-2xl bg-white p-6 ring-1 ring-slate-200">
    <h1 className="font-display text-2xl text-brand-midnight">Projects could not be loaded</h1>
    <p className="mt-2 text-sm leading-6 text-slate-600">The database is not responding. The website still shows its projects. Please reload this page in a minute.</p>
  </div>;
  return <ProjectsManager initial={state} />;
}
