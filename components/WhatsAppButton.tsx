import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
export default function WhatsAppButton() {
  return <Link href={site.contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Clear Span Events on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-[#20bd5a] text-white shadow-xl shadow-green-950/25 transition hover:-translate-y-1 hover:bg-[#159e48]"><MessageCircle size={24}/><span className="sr-only">WhatsApp</span></Link>;
}
