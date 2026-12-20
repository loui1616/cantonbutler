"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { posters } from "@/data/posters";
import { site } from "@/data/site";

const intervalMs = 8000;

export function HeroPosters() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(() => new Set([0]));
  const poster = posters[index];

  useEffect(() => {
    setLoaded((current) => {
      if (current.has(index)) return current;
      const next = new Set(current);
      next.add(index);
      return next;
    });
  }, [index]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % posters.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, index]);

  return (
    <section
      className="under-header relative min-h-[100svh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      {posters.map((item, itemIndex) =>
        loaded.has(itemIndex) ? (
          <img
            key={item.id}
            src={item.photo.src}
            alt={itemIndex === index ? item.photo.alt : ""}
            aria-hidden={itemIndex !== index}
            fetchPriority={itemIndex === 0 ? "high" : "low"}
            className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-700 ${itemIndex === index ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: item.position }}
          />
        ) : null,
      )}
      <div className="scrim-hero absolute inset-0" />
      <img
        src="/brand/mark.png"
        alt="Canton Butler"
        className="pointer-events-none absolute top-[calc(var(--header-offset)+0.5rem)] right-[max(1rem,var(--safe-right))] z-10 h-16 w-auto sm:right-6 sm:h-20 lg:top-24 lg:right-[max(1.5rem,calc((100vw-1280px)/2))] lg:h-28"
      />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-end px-6 pb-14 pt-28 lg:pb-20">
        <p className="text-[12px] uppercase tracking-[0.24em] text-ink/80">{site.eyebrow}</p>
        <div key={poster.id} className="poster-in">
          <h1 className="mt-5 max-w-[11em] text-[clamp(48px,6.6vw,96px)] leading-[0.94]">{poster.h1}</h1>
          <p className="mt-6 max-w-[38rem] text-[18px] leading-[1.55] text-ink/88">{poster.lede}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <CtaButton />
          <Link href="/pricing/" className="link-quiet text-sm tracking-wide text-ink">
            See prices
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2" aria-label="Posters">
          {posters.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-current={itemIndex === index ? "true" : undefined}
              className={`text-[12px] uppercase tracking-[0.16em] ${itemIndex === index ? "text-brass" : "text-ink/55 hover:text-ink"}`}
              onClick={() => setIndex(itemIndex)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-ink/45">
          {poster.photo.place} · {poster.photo.credit}
        </p>
      </div>
    </section>
  );
}
