import Image from "next/image";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({ searchParams }: { searchParams: { next?: string } }) {
  const next = searchParams.next?.startsWith("/admin") ? searchParams.next : "/admin/leads";
  if (await getAdmin()) redirect(next);
  return <main className="grid min-h-screen place-items-center bg-brand-midnight bg-[radial-gradient(60%_60%_at_50%_0%,rgba(11,74,143,.6),transparent)] p-4">
    <div className="w-full max-w-sm">
      <div className="mb-6 flex flex-col items-center text-center text-white">
        <span className="relative block h-16 w-16 overflow-hidden rounded-2xl bg-white"><Image src="/Favicon.png" alt="" fill sizes="64px" className="object-contain p-2" /></span>
        <h1 className="mt-4 font-display text-2xl font-medium">Clear Span Admin</h1>
        <p className="mt-1 text-sm text-white/60">Sign in to manage leads and the website.</p>
      </div>
      <LoginForm next={next} />
    </div>
  </main>;
}
