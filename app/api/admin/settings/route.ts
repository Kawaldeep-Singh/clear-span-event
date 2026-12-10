import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { normalizeSiteSettings, SETTINGS_TAG } from "@/lib/settings";
import { writeSetting } from "@/lib/settings-server";

export const dynamic = "force-dynamic";

export async function PUT(request: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const settings = normalizeSiteSettings(body);
  await writeSetting("site", settings);
  revalidateTag(SETTINGS_TAG);
  return NextResponse.json({ ok: true, settings });
}
