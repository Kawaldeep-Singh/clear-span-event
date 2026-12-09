"use client";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Counts the leading number of a value like "15+" or "5 Lakh+" up from 0 when it scrolls into view. */
export default function CountUp({ value, duration = 1.6, className }: { value: string; duration?: number; className?: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: .6 });
  const reduce = useReducedMotion();
  const hasNumber = Boolean(match);
  const target = match ? Number(match[1]) : 0;
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    if (!hasNumber || reduce) return;
    if (!inView) { setCurrent(0); return; }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      setCurrent(Math.round(easeOut(progress) * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, target, duration, hasNumber]);

  if (!match) return <span className={className}>{value}</span>;
  return <span ref={ref} className={className}>
    <span aria-hidden="true">{current}{match[2]}</span>
    <span className="sr-only">{value}</span>
  </span>;
}
