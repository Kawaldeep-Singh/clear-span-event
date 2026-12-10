import "server-only";
import type { ObjectId } from "mongodb";
import { getDb } from "./db";

export const LEAD_STATUSES = ["new", "contacted", "quoted", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type LeadInput = {
  name: string; phone: string; email: string; eventType: string; structureSize: string; city: string;
  startDate: string; endDate: string; guests: string; addOns: string[]; shortlist: string; message: string; page: string;
};
export type LeadDoc = LeadInput & { _id?: ObjectId; status: LeadStatus; note: string; createdAt: Date; updatedAt: Date };

export async function leadsCollection() {
  return (await getDb()).collection<LeadDoc>("leads");
}

const text = (value: unknown, max: number) => typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

/** Validates an untrusted lead payload. Returns either the clean lead or a user-facing error. */
export function parseLead(body: unknown): { lead: LeadInput } | { error: string } {
  const raw = (body ?? {}) as Record<string, unknown>;
  const lead: LeadInput = {
    name: text(raw.name, 80),
    phone: text(raw.phone, 24),
    email: text(raw.email, 120),
    eventType: text(raw.eventType, 60),
    structureSize: text(raw.structureSize, 60),
    city: text(raw.city, 80),
    startDate: text(raw.startDate, 10),
    endDate: text(raw.endDate, 10),
    guests: text(raw.guests, 8),
    addOns: Array.isArray(raw.addOns) ? raw.addOns.map(item => text(item, 60)).filter(Boolean).slice(0, 12) : [],
    shortlist: text(raw.shortlist, 1500),
    message: typeof raw.message === "string" ? raw.message.trim().slice(0, 2000) : "",
    page: text(raw.page, 120)
  };
  if (lead.name.length < 2) return { error: "Please enter your name." };
  if (lead.phone.replace(/\D/g, "").length < 8) return { error: "Please enter a valid phone number." };
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return { error: "Please enter a valid email address." };
  if (!lead.eventType || !lead.city || !/^\d{4}-\d{2}-\d{2}$/.test(lead.startDate)) return { error: "Please fill in event type, city and start date." };
  if (lead.endDate && !/^\d{4}-\d{2}-\d{2}$/.test(lead.endDate)) lead.endDate = "";
  return { lead };
}
