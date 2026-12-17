"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Image as ImageIcon, Images, Inbox, LayoutTemplate, LogOut, Phone } from "lucide-react";

const links = [
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/projects", label: "Projects", icon: Images },
  { href: "/admin/hero", label: "Hero section", icon: LayoutTemplate },
  { href: "/admin/settings", label: "Contact details", icon: Phone },
  { href: "/admin/popup", label: "Website popup", icon: ImageIcon }
];

export default function AdminNav({ username }: { username: string }) {
  const pathname = usePathname();
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    window.location.assign("/admin/login");
  }

  return <aside className="sticky top-0 z-30 bg-brand-midnight text-white lg:h-screen">
    <div className="flex items-center justify-between gap-3 px-4 py-3 lg:block lg:px-5 lg:py-6">
      <Link href="/admin/leads" className="flex items-center gap-3">
        <span className="relative block h-10 w-10 overflow-hidden rounded-xl bg-white"><Image src="/Favicon.png" alt="" fill sizes="40px" className="object-contain p-1" /></span>
        <span className="leading-tight"><span className="block font-display text-lg">Clear Span</span><span className="block text-[11px] uppercase tracking-[.14em] text-white/50">Admin</span></span>
      </Link>
      <button type="button" onClick={logout} className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm text-white/70 hover:bg-white/10 hover:text-white lg:hidden"><LogOut size={16} aria-hidden="true" /> Logout</button>
    </div>
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:mt-4 lg:flex-col lg:px-3 lg:pb-0">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${active ? "bg-white text-brand-midnight" : "text-white/70 hover:bg-white/10 hover:text-white"}`}><Icon size={17} aria-hidden="true" />{label}</Link>;
      })}
    </nav>
    <div className="absolute inset-x-0 bottom-0 hidden border-t border-white/10 p-4 lg:block">
      <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"><ExternalLink size={15} aria-hidden="true" /> View website</a>
      <div className="mt-2 flex items-center justify-between gap-2 px-2">
        <span className="truncate text-xs text-white/50">Signed in as <span className="text-white/80">{username}</span></span>
        <button type="button" onClick={logout} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white"><LogOut size={14} aria-hidden="true" /> Logout</button>
      </div>
    </div>
  </aside>;
}
