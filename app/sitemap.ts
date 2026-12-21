import type { MetadataRoute } from "next";
import { cities, site } from "@/data/site";
import { getExperiences, getGuides } from "@/lib/content";
import { getPlaces } from "@/lib/places";

export const dynamic = "force-static";

// Static pages have no frontmatter date. These are the source-file dates.
const staticUpdated = {
  "/": "2026-12-19",
  "/services/": "2026-12-19",
  "/services/trip-design/": "2026-12-19",
  "/services/day-butler/": "2026-12-19",
  "/services/remote-support/": "2026-12-19",
  "/pricing/": "2026-12-19",
  "/experiences/": "2026-12-19",
  "/guides/": "2026-12-20",
  "/places/": "2026-12-20",
  "/about/": "2026-12-19",
  "/privacy/": "2026-12-18",
  "/terms/": "2026-12-19",
} as const;

const cityListingUpdated = "2026-12-19";

function latestDate(...dates: string[]) {
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

function sitemapEntry(path: string, lastModified: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path.startsWith("/guides/") ? "monthly" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const guides = getGuides();
  const experiences = getExperiences();
  const places = getPlaces();

  return [
    sitemapEntry("/", staticUpdated["/"]),
    sitemapEntry("/services/", staticUpdated["/services/"]),
    sitemapEntry("/services/trip-design/", staticUpdated["/services/trip-design/"]),
    sitemapEntry("/services/day-butler/", staticUpdated["/services/day-butler/"]),
    sitemapEntry("/services/remote-support/", staticUpdated["/services/remote-support/"]),
    sitemapEntry("/pricing/", staticUpdated["/pricing/"]),
    sitemapEntry(
      "/experiences/",
      latestDate(staticUpdated["/experiences/"], ...experiences.map((item) => item.updated)),
    ),
    ...cities.map((city) =>
      sitemapEntry(
        `/experiences/${city.slug}/`,
        latestDate(
          cityListingUpdated,
          ...experiences.filter((item) => item.city === city.slug).map((item) => item.updated),
        ),
      ),
    ),
    ...experiences.map((item) => sitemapEntry(`/experiences/${item.city}/${item.slug}/`, item.updated)),
    sitemapEntry(
      "/guides/",
      latestDate(
        staticUpdated["/guides/"],
        ...guides.map((guide) => guide.updated),
        ...experiences.map((item) => item.updated),
      ),
    ),
    ...guides.map((guide) => sitemapEntry(`/guides/${guide.slug}/`, guide.updated)),
    sitemapEntry("/places/", latestDate(staticUpdated["/places/"], ...places.map((place) => place.updated))),
    ...places.map((place) => sitemapEntry(`/places/${place.slug}/`, place.updated)),
    sitemapEntry("/about/", staticUpdated["/about/"]),
    sitemapEntry("/privacy/", staticUpdated["/privacy/"]),
    sitemapEntry("/terms/", staticUpdated["/terms/"]),
  ];
}
