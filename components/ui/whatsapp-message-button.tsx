import { IconBrandWhatsapp } from "@tabler/icons-react";

export function WhatsAppMessageButton() {
  return (
    <a
      href="https://wa.me/94758041606"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[35] flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-full bg-primary text-primary-foreground hover:-translate-y-0.5 transition-all duration-300 group"
      aria-label="Message on WhatsApp"
    >
      <span className="pointer-events-none absolute right-14 md:right-[4.25rem] px-3 py-1.5 rounded-full glass text-xs font-medium text-foreground whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
        Chat on WhatsApp
      </span>
      <IconBrandWhatsapp className="h-5 w-5 md:h-7 md:w-7" />
    </a>
  );
}
