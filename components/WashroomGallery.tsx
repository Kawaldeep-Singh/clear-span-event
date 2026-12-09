import Image from "next/image";
import { washroomGallery } from "@/data/rentals";
import Reveal from "./Reveal";

export default function WashroomGallery() {
  return <section className="bg-white py-20 md:py-28"><div className="site-container">
    <Reveal><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
      <div><p className="eyebrow">Inside &amp; out</p><h2 className="section-title mt-4">A closer look at <span className="italic text-brand-orange">the trailer.</span></h2></div>
      <p className="lead max-w-xl lg:justify-self-end">Marble-look walls, backlit mirrors, wood flooring, hand dryers and air-conditioning—arriving on a dedicated vehicle.</p>
    </div></Reveal>
    <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[260px] lg:grid-cols-4">
      {washroomGallery.map((photo, index) => <Reveal key={photo.src} delay={Math.min(index * .04, .2)} className={index === 0 ? "h-full lg:col-span-2 lg:row-span-2" : "h-full"}>
        <figure className="relative h-full overflow-hidden rounded-[1.25rem] bg-brand-warm"><Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 1024px) 90vw, 46vw" : "(max-width: 1024px) 45vw, 23vw"} className="object-cover transition duration-700 hover:scale-[1.04]" /></figure>
      </Reveal>)}
      <Reveal className="col-span-2 h-full lg:col-span-3"><figure className="relative h-full overflow-hidden rounded-[1.25rem] bg-brand-warm"><Image src="/images/washroom-truck-side.jpg" alt="Side view of the washroom trailer on its dedicated truck" fill sizes="(max-width: 1024px) 90vw, 46vw" className="object-cover transition duration-700 hover:scale-[1.03]" /><figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-brand-midnight">Self-contained trailer, delivered to site</figcaption></figure></Reveal>
    </div>
  </div></section>;
}
