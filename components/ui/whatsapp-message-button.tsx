import { IconBrandWhatsapp } from "@tabler/icons-react";

export function WhatsAppMessageButton() {
  return (
    <a
      href="https://wa.me/94758041606"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-6 z-40 hidden md:flex h-11 w-11 items-center justify-center rounded-full glass text-emerald-600 dark:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:-translate-y-0.5 transition-all duration-300 group"
      aria-label="Message on WhatsApp"
    >
      <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-full glass text-xs font-medium text-foreground whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
        Chat on WhatsApp
      </span>
      <IconBrandWhatsapp className="h-5 w-5" />
    </a>
  );
}
