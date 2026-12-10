import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { site } from "@/data/site";

// Next.js marks 404 responses noindex automatically.
export const metadata = { title: "Page not found" };

export default function NotFound() {
  return <SiteShell><section className="bg-brand-warm py-24 md:py-32"><div className="site-container max-w-3xl text-center">
    <p className="font-display text-7xl font-semibold text-brand-orange md:text-8xl">404</p>
    <h1 className="section-title mt-4">This page has moved <span className="italic text-brand-orange">or never existed.</span></h1>
    <p className="lead mx-auto mt-5 max-w-xl">The link may be old or mistyped. Here are the places most visitors are looking for:</p>
    <ul className="mt-8 flex flex-wrap justify-center gap-2">
      {site.nav.filter(item => item.href !== "/").map(item => <li key={item.href}><Link href={item.href} className="chip border-brand-midnight/15 bg-white text-brand-midnight hover:border-brand-midnight/40">{item.label}</Link></li>)}
    </ul>
    <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
      <Link href="/" className="btn-outline"><Home size={16} aria-hidden="true" /> Back to home</Link>
      <Link href="/contact" data-quote className="btn-primary group">Get a quote <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
    </div>
  </div></section></SiteShell>;
}
