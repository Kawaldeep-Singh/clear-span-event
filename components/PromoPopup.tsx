"use client";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useState } from "react";
import PopupDialog from "./PopupDialog";
import { popupImageSrc } from "@/lib/settings";
import type { PopupSettings } from "@/lib/settings";

const STORAGE_KEY = "cs-popup-seen";

function shouldShow(popup: PopupSettings) {
  if (!popup.enabled || !popup.imageVersion) return false;
  const now = Date.now();
  if (popup.startAt && now < Date.parse(popup.startAt)) return false;
  if (popup.endAt && now > Date.parse(popup.endAt)) return false;
  try {
    // A new image (new version) is shown again even to visitors who closed the old one.
    if (popup.frequency === "session") return sessionStorage.getItem(STORAGE_KEY) !== String(popup.imageVersion);
    if (popup.frequency === "daily") {
      const [version, seenAt] = (localStorage.getItem(STORAGE_KEY) ?? "").split(":");
      return version !== String(popup.imageVersion) || now - Number(seenAt) > 24 * 60 * 60 * 1000;
    }
  } catch { /* storage blocked: just show it */ }
  return true;
}

function remember(popup: PopupSettings) {
  try {
    if (popup.frequency === "session") sessionStorage.setItem(STORAGE_KEY, String(popup.imageVersion));
    if (popup.frequency === "daily") localStorage.setItem(STORAGE_KEY, `${popup.imageVersion}:${Date.now()}`);
  } catch { /* ignore */ }
}

export default function PromoPopup({ popup }: { popup: PopupSettings }) {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!shouldShow(popup)) return;
    const timer = window.setTimeout(() => { setOpen(true); remember(popup); }, popup.delaySeconds * 1000);
    return () => window.clearTimeout(timer);
  }, [popup]);

  // Pause smooth scrolling behind the popup.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    return () => { lenis?.start(); };
  }, [open, lenis]);

  const close = useCallback(() => setOpen(false), []);
  return <PopupDialog popup={popup} imageSrc={popupImageSrc(popup.imageVersion)} open={open} onClose={close} />;
}
