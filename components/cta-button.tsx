"use client";

import { whatsappUrl } from "@/data/site";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function CtaButton({ wide = false, onOpen }: { wide?: boolean; onOpen?: () => void }) {
  const href = whatsappUrl();

  return (
    <a
      href={href || "/book/"}
      className={`btn-brass ${wide ? "btn-brass-wide" : ""}`}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
      onClick={() => onOpen?.()}
    >
      Chat on WhatsApp
      <ArrowIcon />
    </a>
  );
}
