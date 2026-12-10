"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SEEN_KEY = "cs-preloader-seen";

// Runs while the HTML is still loading, before the first paint: returning visitors get
// html[data-preloaded], which hides the overlay with CSS so it never flashes on screen.
const skipScript = `try{if(localStorage.getItem("${SEEN_KEY}"))document.documentElement.setAttribute("data-preloaded","")}catch(e){}`;

/** Brand loading screen, shown only on a visitor's first visit so it doesn't delay the page for everyone else. */
export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let seen = false;
    try { seen = Boolean(localStorage.getItem(SEEN_KEY)); localStorage.setItem(SEEN_KEY, "1"); } catch { /* storage blocked: show it as before */ }
    if (seen) { setVisible(false); return; }
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 180 : 1250);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return <>
  <script dangerouslySetInnerHTML={{ __html: skipScript }} />
  <AnimatePresence>
    {visible && <motion.div data-preloader role="status" aria-label="Making room for moments that matter" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? .12 : .45, ease: "easeInOut" }} className="fixed inset-0 z-[1000] grid place-items-center overflow-hidden bg-[#FBF8F2] text-brand-midnight">
      <div aria-hidden="true" className="absolute -left-28 -top-32 h-[26rem] w-[26rem] rounded-full bg-brand-sky/15 blur-[100px]" />
      <div aria-hidden="true" className="absolute -bottom-40 -right-28 h-[30rem] w-[30rem] rounded-full bg-brand-orange/15 blur-[110px]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,194,14,.12),transparent_55%)]" />
      {!reduceMotion && <motion.div aria-hidden="true" initial={{ rotate: 0, scale: .86, opacity: 0 }} animate={{ rotate: 360, scale: 1, opacity: 1 }} transition={{ rotate: { duration: 14, repeat: Infinity, ease: "linear" }, scale: { duration: .7 }, opacity: { duration: .5 } }} className="absolute h-[230px] w-[230px] rounded-full border border-dashed border-brand-orange/25 sm:h-[270px] sm:w-[270px]" />}
      <div className="relative flex flex-col items-center px-6 text-center">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .55, ease: "easeOut" }} className="relative mb-7 h-[120px] w-[134px]">
          <Image src="/logo-transparent.png" alt="Clear Span Events" fill priority sizes="134px" className="object-contain" />
        </motion.div>
        <p className="mb-3 text-[9px] font-extrabold uppercase tracking-[.28em] text-brand-orange">The details are in motion</p>
        <p className="max-w-[24rem] font-display text-[1.55rem] font-medium leading-tight tracking-[-.025em] text-brand-midnight sm:text-[1.8rem]">Making room for <span className="italic text-brand-orange">moments that matter.</span></p>
        <p className="mt-3 text-[10px] font-medium tracking-[.09em] text-brand-midnight/55">German marquees <span aria-hidden="true" className="mx-2 inline-block h-1 w-1 rounded-full bg-brand-orange align-middle" /> Pagodas <span aria-hidden="true" className="mx-2 inline-block h-1 w-1 rounded-full bg-brand-orange align-middle" /> Turnkey builds</p>
        <div className="mt-8 h-[3px] w-40 overflow-hidden rounded-full bg-brand-midnight/10">
          {!reduceMotion && <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: "easeInOut" }} className="block h-full origin-left rounded-full bg-gradient-to-r from-brand-orange to-brand-amber" />}
        </div>
      </div>
    </motion.div>}
  </AnimatePresence>
  </>;
}
