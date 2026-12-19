"use client";

import { usePathname } from "next/navigation";
import { whatsappUrl } from "@/data/site";

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname.replace(/\/$/, "") === "/style-examples") return null;

  const href = whatsappUrl();
  const external = Boolean(href);

  return (
    <a
      href={external ? href : "/book/"}
      className="whatsapp-float group fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-[#25D366] py-3 pr-3 pl-3 text-[#06210f] shadow-[0_10px_30px_rgba(0,0,0,0.35)] lg:right-6 lg:bottom-6"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.05c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38.86-.38h.62c.2 0 .46-.04.72.55.28.64.94 2.2 1.02 2.36.08.16.14.35.03.56-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.32.33-.14.64.19.31.83 1.37 1.78 2.22 1.23 1.09 2.26 1.43 2.58 1.59.32.16.5.13.69-.08.19-.21.8-.93 1.01-1.25.21-.32.43-.26.72-.16.29.1 1.84.87 2.16 1.03.32.16.53.24.61.37.08.13.08.76-.16 1.44z"
        />
      </svg>
      <span className="max-w-0 overflow-hidden text-sm font-medium whitespace-nowrap transition-[max-width] duration-200 group-hover:max-w-40 group-focus-visible:max-w-40">
        WhatsApp
      </span>
      <span className="sr-only">Plan my trip on WhatsApp</span>
    </a>
  );
}
