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
  "/guides/guangzhou-in-three-days/": "广州 三天 行程",
  "/guides/canton-tower/": "广州塔 花城广场",
  "/guides/yuexiu-park-five-rams/": "越秀公园 五羊石像 镇海楼",
  "/guides/nanyue-king-museum/": "南越王博物院 南越王墓",
  "/guides/guangzhou-chimelong/": "广州长隆 野生动物世界",
  "/guides/macau-in-one-day/": "澳门 一日 行程",
  "/guides/guangdong-food/": "广东 美食 guangdong food",
  "/guides/yum-cha-guide/": "早茶 饮茶 yum cha",
  "/guides/cantonese-dinner/": "粤菜 晚餐",
  "/guides/dancong-tea/": "单丛 凤凰单丛",
  "/guides/chaozhou-braised-goose/": "卤鹅",
  "/guides/guangdong-food-souvenirs/": "手信 陈皮 英德红茶",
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
