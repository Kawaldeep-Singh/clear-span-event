import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getAdmin } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return <div className="lg:grid lg:min-h-screen lg:grid-cols-[250px_1fr]">
    <AdminNav username={admin.u} />
    <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
  </div>;
}
