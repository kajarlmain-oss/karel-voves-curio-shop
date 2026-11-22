import { MessageCircle } from "lucide-react";
import { SHOP } from "@/lib/shop";

export function WhatsAppButton() {
  return (
    <a
      href={SHOP.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Napište nám na WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-open px-4 py-3 text-sm font-semibold text-forest shadow-lift transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
