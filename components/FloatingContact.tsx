import { MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/settings-server";
import { telHref, whatsappHref } from "@/lib/settings";

const tip = "pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-brand-midnight opacity-0 shadow-lg ring-1 ring-brand-midnight/[.06] transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block";
const base = "group relative grid h-12 w-12 place-items-center rounded-full border-2 border-white text-white shadow-xl transition duration-300 hover:-translate-y-1 active:scale-95 md:h-14 md:w-14";

export default async function FloatingContact() {
  const settings = await getSiteSettings();
  const primary = settings.phones[0];
  return <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 md:right-5">
    <a href={telHref(primary.phone)} aria-label={`Call Clear Span Events on ${primary.phone}`} className={`${base} bg-brand-orange shadow-orange-900/25 hover:bg-[#dc5d0d]`}>
      <span aria-hidden="true" className={tip}>Call {primary.phone}</span>
      <Phone size={21} aria-hidden="true" className="transition-transform duration-300 group-hover:-rotate-12 md:size-[22px]" />
    </a>
    <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noreferrer" aria-label="Chat with Clear Span Events on WhatsApp" className={`${base} pulse-ring isolate bg-[#20bd5a] shadow-green-950/25 hover:bg-[#159e48]`}>
      <span aria-hidden="true" className={tip}>Chat on WhatsApp</span>
      <MessageCircle size={23} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-12 md:size-6" />
    </a>
  </div>;
}
