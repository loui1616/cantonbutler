import { chinaCities, type ChinaCity } from "@/data/china-cities";

export function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const nameCounts = new Map<string, number>();
for (const city of chinaCities) {
  const key = slugify(city.name);
  nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1);
}

export function placeSlug(city: Pick<ChinaCity, "name" | "region">) {
  const base = slugify(city.name);
  if ((nameCounts.get(base) ?? 0) > 1) return `${base}-${slugify(city.region)}`;
  return base;
}

export function cityByPlaceSlug(slug: string) {
  return chinaCities.find((city) => placeSlug(city) === slug);
}

export function placeHref(city: Pick<ChinaCity, "name" | "region">) {
  return `/places/${placeSlug(city)}/`;
}

export const placeParams = chinaCities.map((city) => ({ slug: placeSlug(city) }));
