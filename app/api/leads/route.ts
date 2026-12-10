import { NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/auth";
import { leadsCollection, parseLead } from "@/lib/leads";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (rateLimited(`lead:${clientIp(request)}`, 6, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many enquiries from this device. Please call or WhatsApp us." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const parsed = parseLead(body);
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });

  try {
    const now = new Date();
    await (await leadsCollection()).insertOne({ ...parsed.lead, status: "new", note: "", createdAt: now, updatedAt: now });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[leads] insert failed:", (error as Error).message);
    return NextResponse.json({ error: "We couldn’t save your enquiry right now. Please WhatsApp or call us." }, { status: 503 });
  }
}
