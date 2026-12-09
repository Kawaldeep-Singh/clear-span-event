import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";
import Reveal from "./Reveal";

export default function PageHero({ crumb, eyebrow, title, copy, image, alt }: { crumb: string; eyebrow: string; title: string; copy: string; image: string; alt: string }) {
  return <section className="relative isolate overflow-hidden bg-brand-midnight text-white">
    <Image src={image} alt={alt} fill priority sizes="100vw" className="ken-burns -z-20 object-cover" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,24,50,.93)_0%,rgba(4,24,50,.78)_45%,rgba(4,24,50,.3)_100%)]" />
    <div className="site-container flex min-h-[440px] flex-col justify-center py-16 md:min-h-[520px] md:py-20">
      <Reveal className="max-w-3xl">
        <nav aria-label="Breadcrumb"><ol className="flex items-center gap-1.5 text-xs font-semibold text-white/60"><li><Link href="/" className="transition-colors hover:text-white">Home</Link></li><li aria-hidden="true"><ChevronRight size={13} /></li><li aria-current="page" className="text-white">{crumb}</li></ol></nav>
        <p className="mt-8 text-xs font-bold uppercase tracking-[.2em] text-brand-amber">{eyebrow}</p>
        <h1 className="mt-3 font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-.035em] sm:text-5xl lg:text-[3.9rem]">{title}</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">{copy}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" data-quote className="btn-primary group">Get a quote <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
          <a href="tel:+919310091706" className="btn-glass"><Phone size={16} aria-hidden="true" /> +91 93100 91706</a>
        </div>
      </Reveal>
    </div>
  </section>;
}
