import { getExperiences, getGuides } from "@/lib/content";
import { getPlaces } from "@/lib/places";

export type SearchPage = {
  title: string;
  href: string;
  kind: "Guide" | "City guide" | "Day";
  text: string;
};

const pageAliases: Record<string, string> = {
  "/experiences/guangzhou/yum-cha/": "早茶 美食 yum cha",
  "/guides/guangzhou-food/": "早茶 美食",
  "/experiences/foshan/ceramics/": "陶瓷 石湾 product 产品",
  "/guides/nanfeng-kiln/": "陶瓷 石湾",
  "/guides/xiangyunsha/": "product 产品",
  "/places/foshan/": "shunde food",
  "/guides/shunde-food/": "shunde food",
};

function plain(value: string) {
  return value
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#*_`>]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function haystack(parts: string[]) {
  return parts.filter(Boolean).join(" ").toLowerCase();
}

export function buildSearchIndex(): SearchPage[] {
  const places = getPlaces().map((place) => {
    const href = `/places/${place.slug}/`;
    return {
      title: place.title,
      href,
      kind: "City guide" as const,
      text: haystack([place.title, place.description, place.city, plain(place.content), "地方", pageAliases[href] ?? ""]),
    };
  });

  const guides = getGuides().map((guide) => {
    const href = `/guides/${guide.slug}/`;
    const categoryAlias =
      guide.category === "Food" ? "美食" : guide.category === "Historic places" || guide.category === "Places" ? "地方" : "";
    return {
      title: guide.title,
      href,
      kind: "Guide" as const,
      text: haystack([
        guide.title,
        guide.description,
        guide.category,
        plain(guide.content),
        categoryAlias,
        pageAliases[href] ?? "",
      ]),
    };
  });

  const experiences = getExperiences().map((experience) => {
    const href = `/experiences/${experience.city}/${experience.slug}/`;
    return {
      title: experience.title,
      href,
      kind: "Day" as const,
      text: haystack([
        experience.title,
        experience.description,
        experience.area,
        plain(experience.content),
        pageAliases[href] ?? "",
      ]),
    };
  });

  return [...places, ...guides, ...experiences];
}
