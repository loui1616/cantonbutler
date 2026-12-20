"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChinaMap } from "@/components/china-map";

export function CityDock({ publishedSlugs }: { publishedSlugs: string[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const canHover = useRef(false);

  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  useEffect(() => {
    setOpen(false);
    setPinned(false);
  }, [pathname]);

  useEffect(() => {
    document.body.dataset.citiesOpen = open ? "1" : "0";
    return () => {
      document.body.dataset.citiesOpen = "0";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setPinned(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const clearClose = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  };

  const close = () => {
    setOpen(false);
    setPinned(false);
  };

  return (
    <>
      {open ? (
        <button
          type="button"
          className="city-dock-backdrop fixed inset-0 z-[34] bg-black/50 lg:hidden"
          aria-label="Close cities"
          onClick={close}
        />
      ) : null}
      <div className="city-dock pointer-events-none fixed inset-x-3 bottom-24 z-[35] flex justify-end lg:inset-x-6">
        <div
          className={`pointer-events-auto flex min-w-0 items-end justify-end gap-3 ${open ? "w-full max-w-[52rem] max-lg:flex-col max-lg:items-stretch" : ""}`}
          onMouseEnter={() => {
            if (!canHover.current) return;
            clearClose();
            setOpen(true);
          }}
          onMouseLeave={() => {
            if (!canHover.current || pinned) return;
            clearClose();
            closeTimer.current = window.setTimeout(() => setOpen(false), 180);
          }}
        >
          {open ? <ChinaMap publishedSlugs={publishedSlugs} /> : null}
          <button
            type="button"
            className="group flex shrink-0 flex-row-reverse items-center rounded-full border border-line bg-paper p-3 text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)] touch-manipulation"
            aria-expanded={open}
            aria-label={open ? "Close cities" : "Open cities"}
            onClick={() => {
              if (open && pinned) {
                close();
                return;
              }
              setOpen(true);
              setPinned(true);
            }}
          >
            <GridMark />
            <span
              className={`overflow-hidden text-sm whitespace-nowrap transition-[max-width,padding] duration-200 ${open ? "max-w-24 pr-2" : "max-w-0 group-hover:max-w-24 group-hover:pr-2 group-focus-within:max-w-24 group-focus-within:pr-2"}`}
            >
              Cities
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

function GridMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <rect x="3" y="3" width="6" height="6" fill="currentColor" />
      <rect x="13" y="3" width="6" height="6" fill="#d4b483" />
      <rect x="3" y="13" width="6" height="6" fill="currentColor" />
      <rect x="13" y="13" width="6" height="6" fill="currentColor" />
    </svg>
  );
}
