"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Images, MapPin, Maximize2, X } from "lucide-react";
import { projectGallery, projectGroups } from "@/data/infrastructure";
import Reveal from "./Reveal";
import { ProjectFillerCard } from "./GridFiller";
import { emptyCells, fillerClasses } from "@/lib/gridFill";

type Group = (typeof projectGroups)[number];
// A category appears as a tab only once it has at least one project.
const visibleGroups = projectGroups.filter(name => name === "All" || projectGallery.some(item => item.group === name));

export default function ProjectsGallery({ limit }: { limit?: number }) {
  const [group, setGroup] = useState<Group>("All");
  const [active, setActive] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const showFilters = !limit;

  const items = useMemo(() => {
    const list = group === "All" ? projectGallery : projectGallery.filter(item => item.group === group);
    return limit ? list.slice(0, limit) : list;
  }, [group, limit]);
  // Every photo of every visible project, in order: the lightbox steps through these.
  const slides = useMemo(() => items.flatMap((project, projectIndex) => {
    const photos = project.photos?.length ? project.photos : [{ src: project.image, alt: project.alt }];
    return photos.map((photo, photoIndex) => ({ ...photo, project, projectIndex, photoIndex, photoCount: photos.length }));
  }), [items]);
  const current = active === null ? null : slides[active];
  // The featured first card takes 2 cells on tablet and 4 (2×2) on desktop.
  // With a single project the free space on desktop is the column beside it, two rows tall.
  const filler = items.length === 1
    ? `${fillerClasses({ sm: 0, lg: 1 })} lg:row-span-2`
    : fillerClasses({ sm: emptyCells(items.length + 1, 2), lg: emptyCells(items.length + 3, 3) });

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive(index => index === null ? null : (index + 1) % slides.length);
      if (event.key === "ArrowLeft") setActive(index => index === null ? null : (index - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, slides.length]);

  useEffect(() => { if (active === null) opener.current?.focus(); }, [active]);

  return <section id="projects" className="bg-white py-14 md:py-20"><div className="site-container">
    <Reveal><div className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
      <div><p className="eyebrow">{limit ? "Selected work" : "Project gallery"}</p><h2 className="section-title mt-4">{limit ? "Projects that " : "Browse by "}<span className="italic text-brand-orange">{limit ? "make an impression." : "event type."}</span></h2></div>
      <p className="lead max-w-xl lg:justify-self-end">{limit ? "Product launches, golf championships, corporate ceremonies and weddings—built for brands that can’t afford a second take." : "Choose a category below and open any project to see its photos up close."}</p>
    </div></Reveal>

    {showFilters && <div role="group" aria-label="Filter projects" className="-mx-[5vw] mb-8 flex gap-2 overflow-x-auto px-[5vw] pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {visibleGroups.map(name => {
        const selected = name === group;
        return <button key={name} type="button" aria-pressed={selected} onClick={() => { setGroup(name); setActive(null); }} className={`chip shrink-0 ${selected ? "border-brand-midnight bg-brand-midnight text-white" : "border-brand-midnight/15 bg-white text-brand-midnight hover:border-brand-midnight/40"}`}>{name}</button>;
      })}
    </div>}

    <motion.ul layout className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-3">
      <AnimatePresence initial={false}>
        {items.map((item, index) => {
          const featured = index === 0;
          return <motion.li layout key={item.title} initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .25 }} className={featured ? "sm:col-span-2 lg:row-span-2" : ""}>
            <button type="button" onClick={event => { opener.current = event.currentTarget; setActive(slides.findIndex(slide => slide.projectIndex === index)); }} className="group relative block h-full w-full overflow-hidden rounded-2xl bg-brand-midnight text-left">
              <Image src={item.image} alt={item.alt} fill sizes={featured ? "(max-width: 1024px) 90vw, 62vw" : "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"} className="scale-[1.03] object-cover transition duration-700 group-hover:scale-[1.07]" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041832]/95 via-[#041832]/45 via-35% to-transparent" />
              {(item.photos?.length ?? 0) > 1 && <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md"><Images size={13} aria-hidden="true" />{item.photos!.length} photos</span>}
              <span aria-hidden="true" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white scale-75 opacity-0 backdrop-blur-md transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={16} /></span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-500 ease-out group-hover:-translate-y-1.5 md:p-6">
                <span className="text-[11px] font-bold uppercase tracking-[.14em] text-brand-amber">{item.category}</span>
                <h3 className={`mt-1.5 font-display font-semibold leading-tight ${featured ? "text-2xl md:text-[2rem]" : "text-xl"}`}>{item.title}</h3>
                {item.location && <p className="mt-2 flex items-center gap-1.5 text-xs text-white/70"><MapPin size={13} aria-hidden="true" />{item.location}</p>}
              </div>
            </button>
          </motion.li>;
        })}
      </AnimatePresence>
      <motion.li layout key="filler" className={filler}><ProjectFillerCard /></motion.li>
    </motion.ul>

    {limit && <div className="mt-10 text-center"><Link href="/projects" className="btn-outline group">View all projects <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link></div>}

    <AnimatePresence>{current && <motion.div data-lenis-prevent role="dialog" aria-modal="true" aria-label={`${current.project.title} project image`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[120] flex items-center justify-center bg-[#041832]/95 p-4 sm:p-8" onClick={() => setActive(null)}>
      <button ref={closeRef} type="button" aria-label="Close project image" className="absolute right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setActive(null)}><X /></button>
      {slides.length > 1 && <button type="button" aria-label="Previous photo" className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-8" onClick={event => { event.stopPropagation(); setActive(index => index === null ? null : (index - 1 + slides.length) % slides.length); }}><ArrowLeft /></button>}
      <div className="relative h-[78vh] w-full max-w-6xl" onClick={event => event.stopPropagation()}>
        <Image key={current.src} src={current.src} alt={current.alt} fill sizes="95vw" className="object-contain" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041832]/90 to-transparent px-4 pb-4 pt-14 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[.16em] text-brand-amber">{current.project.category}{current.project.location ? ` · ${current.project.location}` : ""}</p>
          <h3 className="mt-1 font-display text-2xl text-white">{current.project.title}</h3>
          {current.project.summary && current.photoIndex === 0 && <p className="mx-auto mt-2 hidden max-w-3xl text-sm leading-relaxed text-white/75 md:block">{current.project.summary}</p>}
          <p className="mt-1 text-xs text-white/55 tabular-nums">{current.photoCount > 1 ? `Photo ${current.photoIndex + 1} of ${current.photoCount} · ` : ""}Project {current.projectIndex + 1} / {items.length}</p>
        </div>
      </div>
      {slides.length > 1 && <button type="button" aria-label="Next photo" className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-8" onClick={event => { event.stopPropagation(); setActive(index => index === null ? null : (index + 1) % slides.length); }}><ArrowRight /></button>}
    </motion.div>}</AnimatePresence>
  </div></section>;
}
