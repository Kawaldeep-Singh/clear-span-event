import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
export default function WhatsAppButton() {
  return <Link href={site.contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Clear Span Events on WhatsApp" className="pulse-ring group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-[#20bd5a] text-white shadow-xl shadow-green-950/25 transition hover:-translate-y-1 hover:bg-[#159e48] active:scale-95"><span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-brand-midnight opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">Chat with us</span><MessageCircle size={24} className="transition-transform duration-300 group-hover:rotate-12"/><span className="sr-only">WhatsApp</span></Link>;
}
