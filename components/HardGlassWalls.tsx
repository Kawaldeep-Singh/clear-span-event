import Image from "next/image";
import Reveal from "./Reveal";

const walls = [
  { title: "Hard wall systems", copy: "A finished exterior for premium hospitality and event environments.", image: "/images/structures/page11_1.jpg", alt: "Temporary structure with solid hard-wall panels" },
  { title: "Glass walls", copy: "Bring daylight in while keeping the venue enclosed and composed.", image: "/images/structures/page09_3.jpg", alt: "Clear-span marquee with glazed wall panels" },
  { title: "Glass-fronted venues", copy: "Create a welcoming arrival and a clear view into the event.", image: "/images/projects/page26_2.jpg", alt: "Glass-fronted Garnier activation pavilion" }
];

export default function HardGlassWalls() {
  return <section className="bg-brand-warm py-20 md:py-28"><div className="site-container"><Reveal><div className="mb-10 max-w-3xl"><p className="eyebrow">Enclosure & finish</p><h2 className="section-title mt-4">Hard wall & <span className="italic text-brand-orange">glass walls.</span></h2><p className="mt-4 text-sm leading-7 text-slate-600">Select the enclosure that suits the venue, programme and look of your temporary structure.</p></div></Reveal><div className="grid items-stretch gap-5 md:grid-cols-3">{walls.map((wall,index)=><Reveal key={wall.title} delay={index*.07} className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-brand-midnight/8 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card"><div className="relative h-[230px] shrink-0 overflow-hidden"><Image src={wall.image} alt={wall.alt} fill sizes="(max-width: 768px) 90vw, 30vw" className="object-cover transition duration-700 group-hover:scale-[1.04]"/></div><div className="min-h-[180px] flex-1 p-6 md:min-h-[160px]"><h3 className="font-display text-2xl text-brand-midnight transition-colors duration-300 group-hover:text-brand-orange">{wall.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{wall.copy}</p></div></article></Reveal>)}</div></div></section>;
}
