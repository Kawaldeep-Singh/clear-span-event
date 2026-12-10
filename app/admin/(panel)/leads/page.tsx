import { leadsCollection } from "@/lib/leads";
import LeadsBoard from "@/components/admin/LeadsBoard";
import type { AdminLead } from "@/components/admin/LeadsBoard";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  let leads: AdminLead[] = [];
  let failed = false;
  try {
    const docs = await (await leadsCollection()).find().sort({ createdAt: -1 }).limit(1000).toArray();
    leads = docs.map(({ _id, createdAt, updatedAt, ...lead }) => ({ ...lead, id: String(_id), createdAt: createdAt.toISOString(), updatedAt: updatedAt.toISOString() }));
  } catch (error) {
    console.error("[admin] leads load failed:", (error as Error).message);
    failed = true;
  }
  return <LeadsBoard initialLeads={leads} failed={failed} />;
}
