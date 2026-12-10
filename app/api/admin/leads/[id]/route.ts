import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { LEAD_STATUSES, leadsCollection } from "@/lib/leads";
import type { LeadStatus } from "@/lib/leads";

export const dynamic = "force-dynamic";

function toId(id: string) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const denied = await requireAdmin(); if (denied) return denied;
  const _id = toId(params.id);
  if (!_id) return NextResponse.json({ error: "Invalid lead." }, { status: 400 });
  const body = await request.json().catch(() => ({})) as { status?: string; note?: string };
  const update: { status?: LeadStatus; note?: string; updatedAt: Date } = { updatedAt: new Date() };
  if (body.status !== undefined) {
    if (!LEAD_STATUSES.includes(body.status as LeadStatus)) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    update.status = body.status as LeadStatus;
  }
  if (typeof body.note === "string") update.note = body.note.slice(0, 2000);
  const result = await (await leadsCollection()).updateOne({ _id }, { $set: update });
  return result.matchedCount ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Lead not found." }, { status: 404 });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const denied = await requireAdmin(); if (denied) return denied;
  const _id = toId(params.id);
  if (!_id) return NextResponse.json({ error: "Invalid lead." }, { status: 400 });
  await (await leadsCollection()).deleteOne({ _id });
  return NextResponse.json({ ok: true });
}
