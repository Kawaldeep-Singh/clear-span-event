import { requireAdmin } from "@/lib/auth";
import { leadsCollection } from "@/lib/leads";

export const dynamic = "force-dynamic";

const cell = (value: unknown) => {
  let text = value instanceof Date ? value.toISOString() : Array.isArray(value) ? value.join("; ") : String(value ?? "");
  if (/^[=+\-@]/.test(text)) text = `'${text}`; // stop spreadsheet formula injection
  return `"${text.replace(/"/g, '""')}"`;
};

export async function GET() {
  const denied = await requireAdmin(); if (denied) return denied;
  const leads = await (await leadsCollection()).find().sort({ createdAt: -1 }).toArray();
  const columns = ["createdAt", "status", "name", "phone", "email", "eventType", "structureSize", "city", "startDate", "endDate", "guests", "addOns", "shortlist", "message", "note", "page"] as const;
  const rows = [columns.join(","), ...leads.map(lead => columns.map(key => cell(lead[key])).join(","))];
  const date = new Date().toISOString().slice(0, 10);
  return new Response(`﻿${rows.join("\r\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="clear-span-leads-${date}.csv"`, "Cache-Control": "no-store" }
  });
}
