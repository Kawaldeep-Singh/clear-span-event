import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";
import { QuoteModalProvider } from "./QuoteModal";

export default function SiteShell({ children }: { children: ReactNode }) {
  return <QuoteModalProvider><Navbar/><main>{children}</main><Footer/><FloatingContact/></QuoteModalProvider>;
}
