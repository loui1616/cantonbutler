"use client";

import Link from "next/link";
import { useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { photos, type Photo } from "@/data/photos";
import { servicePriceLabel, services } from "@/data/site";

const boards: Record<
  string,
  { photo: Photo; body: string; kicker: string }
> = {
  "day-butler": {
    photo: photos.street,
    kicker: "The main service",
    body: "A host beside you for up to 10 hours. Translation, reservations, and the route through the city. You pay the venues yourself, and the host's accompanying costs for that day.",
  },
  "trip-design": {
    photo: photos.chen,
    kicker: "Before you travel",
    body: "One fee for the plan. A day-by-day route, the reservations, and the payments you will need on the ground.",
  },
  "remote-support": {
    photo: photos.hero,
    kicker: "From home",
    body: "One problem before you fly: a payment app, an eSIM, or the reservation that is blocking the trip. WhatsApp stays open on the dates you book.",
  },
};

export function ServiceBoard() {
  const [active, setActive] = useState("day-butler");
  const ordered = ["day-butler", "trip-design", "remote-support"]
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);
  const current = ordered.find((service) => service.slug === active) ?? ordered[0];
  const board = boards[current.slug];

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
      <p className="text-[12px] uppercase tracking-[0.22em] text-brass">Services</p>
      <h2 className="mt-4 max-w-[12em] text-[clamp(40px,5vw,72px)] leading-[0.98]">Three ways to hire us</h2>
      <div className="mt-12 grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Butler services">
          {ordered.map((service) => {
            const selected = service.slug === current.slug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                id={`service-tab-${service.slug}`}
                aria-selected={selected}
                aria-controls="service-panel"
                className={`border px-5 py-5 text-left transition-colors duration-200 ${selected ? "border-brass bg-paper" : "border-line bg-transparent hover:border-ink/30"}`}
                onClick={() => setActive(service.slug)}
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-brass">{boards[service.slug].kicker}</span>
                <span className="mt-2 block font-serif text-[28px] leading-none text-ink">{service.name}</span>
                <span className="mt-3 block text-sm text-stone">
                  {service.menu} {servicePriceLabel(service.slug)}
                </span>
              </button>
            );
          })}
        </div>
        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${current.slug}`}
          className="relative min-h-[460px] overflow-hidden bg-abyss lg:col-span-8"
        >
          <img key={board.photo.src} src={board.photo.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="scrim-card absolute inset-0" />
          <div className="relative flex min-h-[460px] flex-col justify-end p-8 lg:p-10">
            <p className="text-[12px] uppercase tracking-[0.22em] text-brass">{board.kicker}</p>
            <h3 className="mt-3 text-[clamp(36px,4vw,60px)] leading-none">{current.name}</h3>
            <p className="mt-4 font-serif text-4xl text-ink">{servicePriceLabel(current.slug)}</p>
            <p className="mt-4 max-w-[36rem] text-[18px] leading-relaxed text-ink/88">{board.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <CtaButton />
              <Link href={current.href} className="link-quiet text-sm text-ink">
                How it works
              </Link>
            </div>
            <p className="mt-6 text-[10px] text-ink/50">
              {board.photo.place} · {board.photo.credit}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
