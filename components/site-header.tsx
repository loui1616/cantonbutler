"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { entryLinks, guideCategories, guideCategoryHref, navExperiences, servicePriceLabel, services } from "@/data/site";

const GUIDE_MENU_PREVIEW = 10;

function Chevron({ up = false }: { up?: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={up ? "rotate-180" : ""}>
      <path d="M2 4.2 6 8l4-3.8" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-5">
      <span
        className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-150 ${open ? "top-[7px] rotate-45" : "top-0"}`}
      />
      <span className={`absolute left-0 top-[7px] h-px w-5 bg-ink ${open ? "opacity-0" : ""}`} />
      <span
        className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-150 ${open ? "top-[7px] -rotate-45" : "top-3.5"}`}
      />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<"services" | "experiences" | "guides" | "entry" | null>(null);
  const closeTimer = useRef<number | null>(null);

  const showDrop = (next: "services" | "experiences" | "guides" | "entry") => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setDrop(next);
  };

  const hideDrop = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDrop(null), 160);
  };

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDrop(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDrop(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || drop !== null ? "hidden" : "";
    document.body.dataset.menuOpen = open ? "1" : "0";
    return () => {
      document.body.style.overflow = "";
      document.body.dataset.menuOpen = "0";
    };
  }, [open, drop]);

  const barSolid = solid || open || drop !== null;

  return (
    <header
      className={`nav-shell fixed inset-x-0 top-0 z-40 pt-[var(--safe-top)] ${barSolid ? "border-b border-line bg-ivory/88" : "border-b border-transparent bg-transparent"} ${barSolid && !open ? "backdrop-blur-md" : ""}`}
      onMouseEnter={() => {
        if (closeTimer.current) window.clearTimeout(closeTimer.current);
      }}
      onMouseLeave={hideDrop}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center pr-[max(1.5rem,var(--safe-right))] pl-[max(1.5rem,var(--safe-left))] lg:h-[72px]">
        <Link href="/" className="min-w-0 truncate font-serif text-[15px] font-semibold uppercase leading-none tracking-[0.22em] text-ink">
          Canton Butler
        </Link>
        <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Primary">
          <NavButton label="Services" open={drop === "services"} onOpen={() => showDrop("services")} />
          <NavButton label="Experiences" open={drop === "experiences"} onOpen={() => showDrop("experiences")} />
          <NavButton label="Guides" open={drop === "guides"} onOpen={() => showDrop("guides")} />
          <NavButton label="Visas" open={drop === "entry"} onOpen={() => showDrop("entry")} />
          <Link href="/pricing/" className="whitespace-nowrap text-sm font-medium text-ink" onMouseEnter={() => setDrop(null)}>
            Pricing
          </Link>
          <Link href="/about/" className="whitespace-nowrap text-sm font-medium text-ink" onMouseEnter={() => setDrop(null)}>
            About
          </Link>
          <CtaButton />
        </nav>
        <button
          type="button"
          className="ml-auto grid h-11 w-11 place-items-center touch-manipulation lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() =>
            setOpen((value) => {
              const next = !value;
              if (next) setDrop(null);
              return next;
            })
          }
        >
          <MenuIcon open={open} />
        </button>
      </div>
      {drop ? (
        <div className="mega-panel hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#0e3140] text-ink lg:block lg:max-h-[calc(100dvh-72px)]">
          <div className="mx-auto max-w-[1280px] px-8 py-8">
            {drop === "services" ? <ServicesPanel /> : null}
            {drop === "experiences" ? <ExperiencesPanel /> : null}
            {drop === "guides" ? <GuidesPanel /> : null}
            {drop === "entry" ? <EntryPanel /> : null}
          </div>
        </div>
      ) : null}
      {open ? (
        <div className="mobile-menu fixed inset-x-0 top-[var(--header-offset)] bottom-0 z-30 overflow-y-auto bg-ivory pt-8 pr-[max(1.5rem,var(--safe-right))] pl-[max(1.5rem,var(--safe-left))] lg:hidden">
          <div className="flex flex-col gap-5 pb-[calc(var(--float-bottom)+4.5rem)]">
            <details>
              <summary className="flex cursor-pointer items-center justify-between font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
                Services
                <Chevron />
              </summary>
              <div className="mt-4 flex flex-col gap-3">
                {services.map((service) => (
                  <Link key={service.href} href={service.href} className="text-base text-ink">
                    {service.name}
                  </Link>
                ))}
              </div>
            </details>
            <details>
              <summary className="flex cursor-pointer items-center justify-between font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
                Experiences
                <Chevron />
              </summary>
              <div className="mt-4 flex flex-col gap-4">
                {navExperiences.map((city) => (
                  <div key={city.slug}>
                    <Link href={city.href} className="text-base text-ink">
                      {city.name}
                    </Link>
                    <div className="mt-2 flex flex-col gap-1 pl-3">
                      {city.items.map((item) => (
                        <Link key={item.href} href={item.href} className="text-sm text-stone">
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </details>
            <details>
              <summary className="flex cursor-pointer items-center justify-between font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
                Guides
                <Chevron />
              </summary>
              <div className="mt-4 flex flex-col gap-4">
                {guideCategories.map((category) => (
                  <div key={category.id}>
                    <Link href={guideCategoryHref(category)} className="text-base text-ink">
                      {category.name}
                    </Link>
                    {category.items.length > 1 ? (
                      <div className="mt-2 flex flex-col gap-1 pl-3">
                        {category.items.slice(0, GUIDE_MENU_PREVIEW).map((item) => (
                          <Link key={item.href} href={item.href} className="text-sm text-stone">
                            {item.label}
                          </Link>
                        ))}
                        {category.items.length > GUIDE_MENU_PREVIEW ? (
                          <Link href={guideCategoryHref(category)} className="text-sm text-brass">
                            View more
                          </Link>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </details>
            <details>
              <summary className="flex cursor-pointer items-center justify-between font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
                Visas
                <Chevron />
              </summary>
              <div className="mt-4 flex flex-col gap-3">
                {entryLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="text-base text-ink">
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
            <Link href="/pricing/" className="font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
              Pricing
            </Link>
            <Link href="/about/" className="font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
              About
            </Link>
          </div>
          <div className="fixed inset-x-0 bottom-0 bg-ivory px-[max(1rem,var(--safe-left))] pb-[var(--float-bottom)] pt-3">
            <CtaButton wide onOpen={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </header>
  );
}

function NavButton({
  label,
  open,
  onOpen,
}: {
  label: string;
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium ${open ? "text-brass" : "text-ink"}`}
      aria-expanded={open}
      onMouseEnter={onOpen}
      onClick={onOpen}
    >
      {label}
      <Chevron up={open} />
    </button>
  );
}

function ServicesPanel() {
  return (
    <div className="grid grid-cols-3 gap-10">
      {services.map((service) => (
        <Link key={service.href} href={service.href} className="group block">
          <span className="flex items-center gap-2 text-[16px] font-medium text-ink">
            <MenuGlyph name="service" />
            {service.name}
          </span>
          <span className="mt-3 block text-[14px] leading-relaxed text-white/70 group-hover:text-ink">
            {service.menu} {servicePriceLabel(service.slug)}.
            {"flagship" in service ? <span className="text-brass"> The main service.</span> : null}
          </span>
        </Link>
      ))}
    </div>
  );
}

function ExperiencesPanel() {
  return (
    <div className="grid grid-cols-4 gap-10">
      {navExperiences.map((city) => (
        <div key={city.slug}>
          <Link href={city.href} className="flex items-center gap-2 text-[16px] font-medium text-ink hover:text-brass">
            <MenuGlyph name="place" />
            {city.name}
          </Link>
          <div className="mt-4 flex flex-col gap-2.5">
            {city.items.map((item) => (
              <Link key={item.href} href={item.href} className="text-[14px] leading-snug text-white/70 hover:text-ink">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function EntryPanel() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start">
      <div>
        <p className="text-[12px] uppercase tracking-[0.22em] text-brass">Entry and exit</p>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75">
          Who may enter the mainland for a short stay, and what the officer writes in the passport. The rules page was checked against the National Immigration Administration in December 2026. Open that page again before a fare that cannot be changed.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {entryLinks.map((item) => (
          <Link key={item.href} href={item.href} className="group block">
            <span className="text-[16px] font-medium text-ink group-hover:text-brass">{item.label}</span>
            <span className="mt-2 block text-[14px] leading-relaxed text-white/70">{item.note}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function GuidesPanel() {
  return (
    <div className="grid grid-cols-4 gap-x-8 gap-y-8 xl:grid-cols-5">
      {guideCategories.map((category) => (
        <div key={category.id}>
          <Link href={guideCategoryHref(category)} className="flex items-center gap-2 text-[16px] font-medium text-ink hover:text-brass">
            <MenuGlyph name={category.id} />
            {category.name}
          </Link>
          <div className="mt-3 flex flex-col gap-2">
            {category.items.slice(0, GUIDE_MENU_PREVIEW).map((item) => (
              <Link key={item.href} href={item.href} className="text-[14px] leading-snug text-white/70 hover:text-ink">
                {item.label}
              </Link>
            ))}
            {category.items.length > GUIDE_MENU_PREVIEW ? (
              <Link href={guideCategoryHref(category)} className="text-[14px] leading-snug text-brass hover:text-ink">
                View more
              </Link>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function MenuGlyph({ name }: { name: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true } as const;
  if (name === "food") {
    return (
      <svg {...common}>
        <path d="M5 3v7a3 3 0 0 0 3 3v8M8 3v7M19 3c-2 3-2 6 0 8v10" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "culture") {
    return (
      <svg {...common}>
        <path d="M4 19h16M6 19V9l6-4 6 4v10" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "historic-places" || name === "place") {
    return (
      <svg {...common}>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    );
  }
  if (name === "places") {
    return (
      <svg {...common}>
        <path d="M4 7l5-2 6 2 5-2v12l-5 2-6-2-5 2V7z" strokeLinejoin="round" />
        <path d="M9 5v12M15 7v12" />
      </svg>
    );
  }
  if (name === "hiking") {
    return (
      <svg {...common}>
        <path d="M3 18 9 8l4 6 2-3 6 7" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "hotels") {
    return (
      <svg {...common}>
        <path d="M3 18V8h10v10M13 18V5h8v13M3 18h18" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "itineraries") {
    return (
      <svg {...common}>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    );
  }
  if (name === "getting-around") {
    return (
      <svg {...common}>
        <path d="M4 15h16l-2-6H8L4 15zM7 15v3M17 15v3M4 12h16" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "practical") {
    return (
      <svg {...common}>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11c.5.4 1 1.2 1 2h4c0-.8.5-1.6 1-2a6 6 0 0 0-3-11z" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </svg>
  );
}
