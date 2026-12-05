import { MessageCircle } from "lucide-react";
import { getWhatsAppOrderUrl } from "@/config/seo";

export function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppOrderUrl(
    "Hi Vape Shop Bangalore, I would like to place an order for same-day delivery."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp (+91 80531 96885)"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border-2 border-white bg-red-600 px-4 py-3 text-xs font-extrabold text-white shadow-lg transition hover:scale-105 hover:bg-red-700 sm:px-5 sm:py-3.5 sm:text-sm"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp Order</span>
    </a>
  );
}
