import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { parseProjects } from "@/lib/projects";
import { PROJECTS_TAG, saveProjects } from "@/lib/projects-server";

export const dynamic = "force-dynamic";

export async function PUT(request: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await request.json().catch(() => null) as { rev?: unknown } | null;
  const rev = body?.rev;
  if (typeof rev !== "number" || !Number.isInteger(rev) || rev < 0) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const parsed = parseProjects(body);
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    const state = await saveProjects(parsed.value, rev);
    if (!state) return NextResponse.json({ error: "Projects were changed in another tab or by someone else. Reload the page and try again." }, { status: 409 });
    revalidateTag(PROJECTS_TAG);
    return NextResponse.json({ ok: true, state });
  } catch (error) {
    console.error("[projects] save failed:", (error as Error).message);
    return NextResponse.json({ error: "Could not reach the database. Please try again." }, { status: 503 });
  }
}
