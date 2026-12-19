"use client";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function openInquiry() {
  window.dispatchEvent(new Event("cantonbutler:inquiry"));
}

export function CtaButton({ wide = false, onOpen }: { wide?: boolean; onOpen?: () => void }) {
  return (
    <button
      type="button"
      className={`btn-brass ${wide ? "btn-brass-wide" : ""}`}
      onClick={() => {
        onOpen?.();
        openInquiry();
      }}
    >
      Plan My Trip
      <ArrowIcon />
    </button>
  );
}
