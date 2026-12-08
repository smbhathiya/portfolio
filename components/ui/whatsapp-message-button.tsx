import { IconBrandWhatsapp } from "@tabler/icons-react";

export function WhatsAppMessageButton() {
  return (
    <a
      href="https://wa.me/94758041606"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-6 z-40 hidden md:inline-flex items-center gap-2 h-11 px-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
      aria-label="Message on WhatsApp"
    >
      <IconBrandWhatsapp className="h-5 w-5 shrink-0" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-[110px] transition-all duration-300 text-xs font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
