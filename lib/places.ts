import fs from "fs";
import path from "path";
import { chinaCities } from "@/data/china-cities";
import { placeSections, type PlaceSectionTitle } from "@/data/place-sections";
import { cityByPlaceSlug, placeSlug } from "@/data/place-slugs";
import { areaServed } from "@/data/site";
import { getGuides } from "@/lib/content";

export type Place = {
  slug: string;
  title: string;
  description: string;
  city: string;
  region: string;
  hosted: boolean;
  updated: string;
  content: string;
};

function readMatter(filePath: string) {
  const raw = fs.readFileSync(filePath, "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter in ${filePath}`);
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1).replace(/\\"/g, '"');
    }
    data[key] = value;
  }
  return { data, content: match[2].trim() };
}

function requireField(data: Record<string, string>, key: string, file: string) {
  const value = data[key];
  if (!value) throw new Error(`${file} is missing ${key}`);
  return value;
}

export function getPlaces(): Place[] {
  const dir = path.join(process.cwd(), "content", "places");
  if (!fs.existsSync(dir)) return [];
  const knownTitles = new Set(placeSections.map((section) => section.title));
  const places = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = readMatter(path.join(dir, file));
      const city = requireField(data, "city", file);
      const region = requireField(data, "region", file);
      const match = chinaCities.find((item) => item.name === city && item.region === region);
      if (!match) throw new Error(`${file} does not match a map city`);
      const slug = placeSlug(match);
      if (file.replace(/\.md$/, "") !== slug) {
        throw new Error(`${file} should be named ${slug}.md`);
      }
      const hosted = requireField(data, "hosted", file) === "yes";
      const inService = (areaServed as readonly string[]).includes(city);
      if (hosted !== inService) {
        throw new Error(`${file} hosted flag does not match the service area`);
      }
      for (const line of content.split(/\r?\n/)) {
        if (!line.startsWith("## ")) continue;
        const title = line.slice(3).trim();
        if (!knownTitles.has(title as PlaceSectionTitle)) {
          throw new Error(`${file} has unknown section ${title}`);
        }
      }
      return {
        slug,
        title: requireField(data, "title", file),
        description: requireField(data, "description", file),
        city,
        region,
        hosted,
        updated: requireField(data, "updated", file),
        content,
      };
    });
  return places.sort((a, b) => a.title.localeCompare(b.title));
}

export function getPlace(slug: string) {
  return getPlaces().find((place) => place.slug === slug);
}

function guideSlugSet() {
  return new Set(getGuides().map((guide) => guide.slug));
}

export function cityGuideSlug(slug: string, guides = guideSlugSet()) {
  if (guides.has(slug)) return slug;
  if (slug === "zhongshan" && guides.has("zhongshan-cuiheng")) {
    return "zhongshan-cuiheng";
  }
  return null;
}

export function cityDirectoryLinks() {
  const places = new Set(getPlaces().map((place) => place.slug));
  const guides = guideSlugSet();
  const ready: string[] = [];
  const hrefs: Record<string, string> = {};

  for (const city of chinaCities) {
    const slug = placeSlug(city);
    if (places.has(slug)) {
      ready.push(slug);
      hrefs[slug] = `/places/${slug}/`;
      continue;
    }
    const guideSlug = cityGuideSlug(slug, guides);
    if (!guideSlug) continue;
    ready.push(slug);
    hrefs[slug] = `/guides/${guideSlug}/`;
  }

  return { ready, hrefs };
}

export function placeCity(slug: string) {
  return cityByPlaceSlug(slug);
}

export function splitPlaceContent(source: string) {
  const blocks = source
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n(?=## )/);
  const intro = blocks[0]?.startsWith("## ") ? "" : (blocks.shift() ?? "").trim();
  const sections = blocks.map((block) => {
    const newline = block.indexOf("\n");
    const title = (newline === -1 ? block.slice(3) : block.slice(3, newline)).trim();
    const body = newline === -1 ? "" : block.slice(newline + 1).trim();
    return { title, body };
  });
  return { intro, sections };
}

export type PlaceLink = { label: string; href: string };

export type PlaceCard = {
  id: string;
  title: string;
  summary: string;
  links: PlaceLink[];
};

export function placeHub(source: string) {
  const { intro, sections } = splitPlaceContent(source);
  const introText = intro
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("- "))
    .join(" ");
  const cards: PlaceCard[] = sections.map((section) => {
    const links: PlaceLink[] = [];
    const summary: string[] = [];
    for (const line of section.body.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const match = trimmed.match(/^- \[([^\]]+)\]\(([^)]+)\)$/);
      if (match) links.push({ label: match[1], href: match[2] });
      else if (!trimmed.startsWith("- ")) summary.push(trimmed);
    }
    const known = placeSections.find((item) => item.title === section.title);
    return {
      id: known?.id ?? section.title,
      title: section.title,
      summary: summary.join(" "),
      links,
    };
  });
  return { intro: introText, cards };
}
