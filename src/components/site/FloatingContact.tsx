import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/links";

export function FloatingContact() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_10px_40px_-5px_rgba(16,185,129,0.6)] transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
    </a>
  );
}
