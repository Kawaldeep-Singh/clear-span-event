"use client";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { site } from "@/data/site";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="grid min-h-[70svh] place-items-center bg-brand-warm px-6 py-24 text-center">
    <div className="max-w-xl">
      <p className="eyebrow justify-center">Something went wrong</p>
      <h1 className="section-title mt-4">We couldn’t load <span className="italic text-brand-orange">this page.</span></h1>
      <p className="lead mt-5">Please try again. If it keeps happening, call or WhatsApp us on <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-brand-navy underline">{site.contact.phone}</a>.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="btn-primary"><RotateCcw size={16} aria-hidden="true" /> Try again</button>
        <Link href="/" className="btn-outline">Back to home</Link>
      </div>
    </div>
  </main>;
}
