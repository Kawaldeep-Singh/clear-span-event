import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";
import PromoPopup from "./PromoPopup";
import BusinessSchema from "./BusinessSchema";
import { QuoteModalProvider } from "./QuoteModal";
import { SiteSettingsProvider } from "./SiteSettingsContext";
import { getPopupSettings, getSiteSettings } from "@/lib/settings-server";

export default async function SiteShell({ children }: { children: ReactNode }) {
  const [settings, popup] = await Promise.all([getSiteSettings(), getPopupSettings()]);
  return <SiteSettingsProvider value={settings}>
    <BusinessSchema settings={settings} />
    <QuoteModalProvider><Navbar/><main>{children}</main><Footer/><FloatingContact/></QuoteModalProvider>
    <PromoPopup popup={popup} />
  </SiteSettingsProvider>;
}
