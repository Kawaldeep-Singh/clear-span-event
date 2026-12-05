import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function SiteShell({ children }: { children: ReactNode }) {
  return <><Navbar/><main>{children}</main><Footer/><WhatsAppButton/></>;
}
