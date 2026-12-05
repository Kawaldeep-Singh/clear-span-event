"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return <ReactLenis root options={{ autoRaf: true, anchors: true, lerp: 0.085, smoothWheel: true, syncTouch: false, respectReducedMotion: true }}>{children}</ReactLenis>;
}
