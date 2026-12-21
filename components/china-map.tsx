"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { chinaCities, type ChinaCity } from "@/data/china-cities";
import { chinaMap, type ChinaProvince } from "@/data/china-map";
import { placeSlug } from "@/data/place-slugs";
import { areaServed } from "@/data/site";

type SearchPage = {
  title: string;
  href: string;
  kind: "Guide" | "City guide" | "Day";
  text: string;
};

let searchPages: SearchPage[] | null = null;
let searchPagesRequest: Promise<SearchPage[]> | null = null;

function loadSearchPages() {
  if (searchPages) return Promise.resolve(searchPages);
  if (!searchPagesRequest) {
    searchPagesRequest = fetch("/search-pages")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<SearchPage[]>;
      })
      .then((pages) => {
        searchPages = pages;
        return pages;
      })
      .catch((error) => {
        searchPagesRequest = null;
        throw error;
      });
  }
  return searchPagesRequest;
}

function pageNeedleReady(needle: string) {
  return needle.length >= 2 || /[\u3400-\u9fff]/.test(needle);
}

const hostedProvince = new Set(["Guangdong", "Macau"]);

function isHosted(city: ChinaCity) {
  return (areaServed as readonly string[]).includes(city.name);
}

function citiesFor(province: ChinaProvince) {
  if (province.id === "Taiwan") return [];
  if (province.region === "municipal" || province.region === "autonomous") {
    return chinaCities.filter((city) => city.name === province.name);
  }
  if (province.id === "Xinjiang") {
    return chinaCities.filter((city) => city.region === "Xinjiang" || city.region === "Xinjiang (XPCC)");
  }
  return chinaCities.filter((city) => city.region === province.region);
}

function sortCities(cities: ChinaCity[], published: Set<string>) {
  return [...cities].sort((a, b) => {
    const hosted = Number(isHosted(b)) - Number(isHosted(a));
    if (hosted) return hosted;
    const ready = Number(published.has(placeSlug(b))) - Number(published.has(placeSlug(a)));
    if (ready) return ready;
    return a.name.localeCompare(b.name);
  });
}

function provinceFor(city: ChinaCity) {
  if (city.region === "Xinjiang (XPCC)") return chinaMap.provinces.find((province) => province.id === "Xinjiang");
  if (city.region === "municipal" || city.region === "autonomous") {
    return chinaMap.provinces.find((province) => province.id === city.name);
  }
  return chinaMap.provinces.find((province) => province.region === city.region);
}

export function ChinaMap({
  publishedSlugs,
  cityHrefs,
}: {
  publishedSlugs: string[];
  cityHrefs: Record<string, string>;
}) {
  const published = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);
  const [selected, setSelected] = useState("Guangdong");
  const [hovered, setHovered] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [pages, setPages] = useState<SearchPage[] | null>(searchPages);
  const activeId = hovered ?? selected;
  const active = chinaMap.provinces.find((province) => province.id === activeId) ?? chinaMap.provinces[0];
  const needle = query.trim().toLowerCase();

  useEffect(() => {
    let live = true;
    loadSearchPages()
      .then((next) => {
        if (live) setPages(next);
      })
      .catch(() => {
        if (live) setPages([]);
      });
    return () => {
      live = false;
    };
  }, []);

  const matches = useMemo(() => {
    if (!needle) return [];
    return chinaCities.filter((city) => `${city.name} ${city.zh} ${city.region}`.toLowerCase().includes(needle));
  }, [needle]);

  const pageMatches = useMemo(() => {
    if (!needle || !pages || !pageNeedleReady(needle)) return [];
    return pages
      .filter((page) => page.text.includes(needle))
      .sort((a, b) => {
        const title = Number(b.title.toLowerCase().includes(needle)) - Number(a.title.toLowerCase().includes(needle));
        if (title) return title;
        return a.title.localeCompare(b.title);
      })
      .slice(0, 12);
  }, [needle, pages]);

  const listed = sortCities(needle ? matches : citiesFor(active), published);
  const hostedHere = listed.some((city) => isHosted(city));
  const noMatches = Boolean(needle) && pages !== null && matches.length === 0 && pageMatches.length === 0;

  return (
    <div className="cities-panel flex w-full min-w-0 overflow-hidden border border-line bg-paper text-ink shadow-[0_16px_40px_rgba(0,0,0,0.35)] lg:flex-1">
      <div className="flex w-full min-w-0 flex-col lg:w-[min(16rem,42%)] lg:shrink-0 lg:border-r lg:border-line">
        <div className="border-b border-line px-4 py-3">
          <p className="text-[12px] uppercase tracking-[0.16em] text-stone">Cities</p>
          <input
            value={query}
            onChange={(event) => {
              const value = event.target.value;
              setQuery(value);
              const next = value.trim().toLowerCase();
              if (!next) return;
              const found = chinaCities.find((city) => `${city.name} ${city.zh} ${city.region}`.toLowerCase().includes(next));
              const province = found ? provinceFor(found) : undefined;
              if (province) setSelected(province.id);
            }}
            placeholder="Search a city or a page"
            aria-label="Search cities and pages"
            className="mt-3 w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-stone focus:border-brass"
          />
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {chinaMap.provinces.map((province) => {
              const on = province.id === selected;
              const hosted = hostedProvince.has(province.id);
              return (
                <button
                  key={province.id}
                  type="button"
                  className={`shrink-0 border px-3 py-2 text-[12px] tracking-[0.04em] touch-manipulation ${
                    on ? "border-brass text-brass" : hosted ? "border-line text-ink" : "border-line text-stone"
                  }`}
                  aria-pressed={on}
                  onClick={() => {
                    setSelected(province.id);
                    setQuery("");
                  }}
                >
                  {province.name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
          <p className="font-serif text-[28px] leading-none">{needle ? "Matches" : active.name}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
            {noMatches
              ? "No matches."
              : needle
                ? "Open a city or a page."
                : hostedHere
                  ? "Open a city for its guide."
                  : `Open a city for its guide. ${active.name} is not a hosted day.`}
          </p>
          {active.id === "Hong Kong" && !needle ? (
            <Link href="/guides/hong-kong-high-speed-rail/" className="link-quiet mt-2 inline-block text-[13px] text-ink">
              The train into Canton
            </Link>
          ) : null}
          {needle && listed.length > 0 ? <p className="mt-3 text-[12px] uppercase tracking-[0.16em] text-stone">Cities</p> : null}
          {!needle || listed.length > 0 ? (
            <ul className="mt-3">
              {listed.map((city) => {
                const ready = published.has(placeSlug(city));
                return (
                  <li key={`${city.name}-${city.region}`}>
                    <Link
                      href={cityHrefs[placeSlug(city)] ?? `/places/${placeSlug(city)}/`}
                      className="flex items-baseline justify-between gap-3 py-1.5 text-sm text-ink"
                    >
                      <span>{city.name}</span>
                      {isHosted(city) ? null : (
                        <span className="text-[11px] tracking-[0.08em] text-stone uppercase">{ready ? "Guide" : "Soon"}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
          {needle && pageMatches.length > 0 ? (
            <>
              <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-stone">Pages</p>
              <ul className="mt-2">
                {pageMatches.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className="flex items-baseline justify-between gap-3 py-1.5 text-sm text-ink">
                      <span className="min-w-0">{page.title}</span>
                      <span className="shrink-0 text-[11px] tracking-[0.08em] text-stone uppercase">{page.kind}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
      <div className="relative hidden min-w-0 flex-1 bg-ivory lg:block">
        <svg viewBox={`0 0 ${chinaMap.width} ${chinaMap.height}`} className="h-full w-full" role="group" aria-label="China">
          {chinaMap.provinces.map((province) => {
            const on = province.id === activeId;
            const hosted = hostedProvince.has(province.id);
            const matched = needle ? matches.some((city) => provinceFor(city)?.id === province.id) : false;
            const fill = on ? (hosted ? "#d4b483" : "#d7d0c4") : matched || hosted ? "#8a704c" : "#243033";
            return (
              <path
                key={province.id}
                d={province.d}
                fill={fill}
                stroke="#0c1214"
                strokeWidth={on ? 1.6 : 0.8}
                className="cursor-pointer outline-none focus-visible:stroke-brass"
                role="button"
                tabIndex={0}
                aria-label={province.name}
                aria-pressed={province.id === selected}
                onMouseEnter={() => setHovered(province.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(province.id)}
                onBlur={() => setHovered(null)}
                onClick={() => {
                  setSelected(province.id);
                  setQuery("");
                }}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  setSelected(province.id);
                  setQuery("");
                }}
              />
            );
          })}
          {chinaMap.provinces
            .filter((province) => province.small)
            .map((province) => {
              const on = province.id === activeId;
              const hosted = hostedProvince.has(province.id);
              return (
                <circle
                  key={`${province.id}-mark`}
                  cx={province.cx}
                  cy={province.cy}
                  r={on ? 11 : 8}
                  fill={on ? (hosted ? "#d4b483" : "#d7d0c4") : hosted ? "#d4b483" : "#a39c92"}
                  stroke="#0c1214"
                  strokeWidth="1.5"
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(province.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => {
                    setSelected(province.id);
                    setQuery("");
                  }}
                />
              );
            })}
        </svg>
      </div>
    </div>
  );
}
