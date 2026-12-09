import { clients } from "@/data/infrastructure";

export default function Marquee() {
  const items = [...clients, ...clients];
  return <section aria-labelledby="clients-heading" className="border-b border-brand-midnight/[.06] bg-white py-8 md:py-10">
    <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
      <h2 id="clients-heading" className="shrink-0 text-xs font-bold uppercase tracking-[.16em] text-slate-500">Trusted on site by<span className="sr-only">: {clients.join(", ")}</span></h2>
      <div aria-hidden="true" className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-12 whitespace-nowrap md:gap-16">
          {items.map((name, index) => <span key={`${name}-${index}`} className="font-display text-xl font-semibold tracking-[-.01em] text-brand-midnight/45 transition-colors hover:text-brand-midnight md:text-2xl">{name}</span>)}
        </div>
      </div>
    </div>
  </section>;
}
