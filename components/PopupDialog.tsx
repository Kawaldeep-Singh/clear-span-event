"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import type { PopupSettings } from "@/lib/settings";

type Props = {
  popup: PopupSettings;
  imageSrc: string | null;
  open: boolean;
  onClose: () => void;
  /** Admin preview: links don't navigate away, they just close the preview. */
  preview?: boolean;
};

/** The popup as visitors see it. Shared by the website and the admin preview so both always match. */
export default function PopupDialog({ popup, imageSrc, open, onClose, preview = false }: Props) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); root.style.overflow = previous; };
  }, [open, onClose]);

  const isExternal = /^https?:\/\//i.test(popup.link);
  const linkProps = {
    href: popup.link,
    target: isExternal && !preview ? "_blank" : undefined,
    rel: isExternal ? "noreferrer" : undefined,
    onClick: (event: MouseEvent) => { if (preview) event.preventDefault(); onClose(); }
  };
  const hasText = Boolean(popup.title || popup.message);
  const hasButton = Boolean(popup.link && popup.buttonText);
  const label = popup.title || popup.alt || "Announcement";

  const image = imageSrc && <Image src={imageSrc} alt={popup.alt || popup.title || "Clear Span Events announcement"} width={1200} height={1200} unoptimized className={`h-auto w-full object-contain ${hasText ? "max-h-[56svh]" : "max-h-[72svh]"}`} />;

  return <AnimatePresence>{open && <motion.div className="fixed inset-0 z-[105] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <button type="button" tabIndex={-1} aria-label="Close" onClick={onClose} className="absolute inset-0 cursor-default bg-[#041832]/75 backdrop-blur-[3px]" />
    <motion.div role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent
      initial={{ opacity: 0, scale: reduce ? 1 : .94, y: reduce ? 0 : 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: reduce ? 1 : .96 }} transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-[1.5rem] bg-white shadow-[0_30px_90px_rgba(4,24,50,.5)]">
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close announcement" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand-midnight shadow-md backdrop-blur transition duration-300 hover:rotate-90 hover:bg-white"><X size={18} aria-hidden="true" /></button>
      {image && (popup.link && !hasButton ? <a {...linkProps} className="block">{image}</a> : image)}
      {(hasText || hasButton) && <div className={`p-5 sm:p-6 ${image ? "border-t border-brand-midnight/[.06]" : "pt-14"}`}>
        {popup.title && <h2 className="pr-8 font-display text-2xl font-semibold leading-tight text-brand-midnight sm:text-[1.7rem]">{popup.title}</h2>}
        {popup.message && <p className={`whitespace-pre-line text-[15px] leading-6 text-slate-600 ${popup.title ? "mt-2" : ""}`}>{popup.message}</p>}
        {hasButton && <a {...linkProps} className={`btn-primary group w-full ${hasText ? "mt-5" : ""}`}>{popup.buttonText} <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>}
      </div>}
    </motion.div>
  </motion.div>}</AnimatePresence>;
}
