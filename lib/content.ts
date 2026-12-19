import fs from "fs";
import path from "path";
import { cities, guideCategories, type GuideCategory } from "@/data/site";

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: GuideCategory;
  updated: string;
  content: string;
};

export type Experience = {
  slug: string;
  city: string;
  title: string;
  description: string;
  duration: string;
  area: string;
  priceBand: string;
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

export function getGuides(): Guide[] {
  const dir = path.join(process.cwd(), "content", "guides");
  const order = guideCategories.map((category) => category.name);
  const guides = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = readMatter(path.join(dir, file));
      const category = requireField(data, "category", file);
      if (!order.includes(category as GuideCategory)) {
        throw new Error(`${file} has unknown category ${category}`);
      }
      return {
        slug: file.replace(/\.md$/, ""),
        title: requireField(data, "title", file),
        description: requireField(data, "description", file),
        category: category as GuideCategory,
        updated: requireField(data, "updated", file),
        content,
      };
    });
  return guides.sort(
    (a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.title.localeCompare(b.title),
  );
}

export function getGuide(slug: string) {
  return getGuides().find((guide) => guide.slug === slug);
}

export function getExperiences(): Experience[] {
  const dir = path.join(process.cwd(), "content", "experiences");
  const known = new Set(cities.map((city) => city.slug));
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = readMatter(path.join(dir, file));
      const city = requireField(data, "city", file);
      if (!known.has(city as (typeof cities)[number]["slug"])) {
        throw new Error(`${file} has unknown city ${city}`);
      }
      return {
        slug: file.replace(/\.md$/, ""),
        city,
        title: requireField(data, "title", file),
        description: requireField(data, "description", file),
        duration: requireField(data, "duration", file),
        area: requireField(data, "area", file),
        priceBand: requireField(data, "priceBand", file),
        updated: requireField(data, "updated", file),
        content,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getExperience(city: string, slug: string) {
  return getExperiences().find((item) => item.city === city && item.slug === slug);
}

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
