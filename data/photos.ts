export type Photo = {
  src: string;
  alt: string;
  place: string;
  credit: string;
  href: string;
};

export const photos = {
  hero: {
    src: "/photos/hero.jpg",
    alt: "Guangzhou at dusk, the Pearl River and Zhujiang New Town",
    place: "Guangzhou",
    credit: "chensiyuan, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Guangzhou_dusk_panorama.jpg",
  },
  shamian: {
    src: "/photos/guangzhou.jpg",
    alt: "The tree-lined waterfront on Shamian Island, Guangzhou",
    place: "Shamian, Guangzhou",
    credit: "Wikimedia Commons, CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:ShamianIsland.JPG",
  },
  foshan: {
    src: "/photos/foshan.jpg",
    alt: "The gate of the Foshan Ancestral Temple",
    place: "Ancestral Temple, Foshan",
    credit: "xiquinhosilva, CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Foshan_Ancestral_Temple_39539-Foshan_(49042475643).jpg",
  },
  huaqiangbei: {
    src: "/photos/shenzhen.jpg",
    alt: "Huaqiangbei and Shennan Road in Shenzhen",
    place: "Huaqiangbei, Shenzhen",
    credit: "Charlie Fong, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Huaqiangbei%26Shennan_Cross2021.jpg",
  },
  skyline: {
    src: "/photos/skyline.jpg",
    alt: "The Futian skyline in Shenzhen",
    place: "Futian, Shenzhen",
    credit: "Charlie Fong, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Commercial_area_of_futian_to_east2020.jpg",
  },
  macau: {
    src: "/photos/macau.jpg",
    alt: "The Ruins of St. Paul's in Macau",
    place: "Ruins of St. Paul's, Macau",
    credit: "GG001213, CC0",
    href: "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E4%B8%89%E5%B7%B4%E7%89%8C%E5%9D%8A.jpg",
  },
  chen: {
    src: "/photos/chen.jpg",
    alt: "The front of the Chen Clan Ancestral Hall in Guangzhou",
    place: "Chen Clan Ancestral Hall, Guangzhou",
    credit: "Shujianyang, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Chen_Clan_Ancestral_Hall_2025.06_02.jpg",
  },
  street: {
    src: "/photos/street.jpg",
    alt: "Shangxiajiu pedestrian street in Guangzhou",
    place: "Shangxiajiu, Guangzhou",
    credit: "钉钉, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Shangxiajiu_Pedestrian_Street_2.jpg",
  },
  kiln: {
    src: "/photos/kiln.jpg",
    alt: "The ancient Nanfeng kiln in Foshan",
    place: "Nanfeng kiln, Foshan",
    credit: "Katelulu, CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Ancient-nanfeng-kiln-1.jpg",
  },
  lionDance: {
    src: "/photos/lion-dance.jpg",
    alt: "A southern lion dance in the courtyard of the Wong Fei-hung Memorial Hall, Foshan",
    place: "Wong Fei-hung Memorial Hall, Foshan",
    credit: "钉钉, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Lion_dances_at_Wong_Fei-hung_Memorial_Hall.jpg",
  },
  doubleSkinMilk: {
    src: "/photos/double-skin-milk.jpg",
    alt: "A bowl of double-skin milk with the skin lifted on a spoon",
    place: "Double-skin milk",
    credit: "钉钉, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Double_skin_milk_2.jpg",
  },
  zumiao: {
    src: "/photos/zumiao.jpg",
    alt: "Wanfutai, the opera stage in the Foshan Ancestral Temple",
    place: "Wanfutai, Ancestral Temple, Foshan",
    credit: "钉钉, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:%E4%B8%87%E7%A6%8F%E5%8F%B0.jpg",
  },
  liangyuan: {
    src: "/photos/liangyuan.jpg",
    alt: "A pavilion and pond in Liangyuan Garden, Foshan",
    place: "Liangyuan, Foshan",
    credit: "钉钉, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Liang%27s_Garden.jpg",
  },
  fengjian: {
    src: "/photos/fengjian.jpg",
    alt: "Mingyuan Bridge over the canal in Fengjian village, Shunde",
    place: "Mingyuan Bridge, Fengjian, Shunde",
    credit: "Yuqing Denga, Yi Huang, Chen Zhang, Juan Cheng, Weiqi Zhao, CC BY 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Mingyuan_bridge_in_Fengjian_village.jpg",
  },
} as const satisfies Record<string, Photo>;

export const photoCredits = Object.values(photos);

export function cityPhoto(slug: string): Photo {
  if (slug === "guangzhou") return photos.shamian;
  if (slug === "foshan") return photos.foshan;
  if (slug === "shenzhen") return photos.skyline;
  if (slug === "macau") return photos.macau;
  return photos.hero;
}

export function guidePhoto(slug: string): Photo | null {
  if (slug === "shunde-double-skin-milk") return photos.doubleSkinMilk;
  if (slug === "ancestral-halls") return photos.chen;
  if (slug === "foshan-overlooked") return photos.foshan;
  if (slug === "guangzhou-arcade-streets") return photos.street;
  if (slug === "zumiao") return photos.zumiao;
  if (slug === "liangyuan-garden") return photos.liangyuan;
  if (slug === "nanfeng-kiln") return photos.kiln;
  if (slug === "fengjian-water-town") return photos.fengjian;
  return null;
}

export function experiencePhoto(city: string, slug: string): Photo {
  if (slug === "shamian") return photos.shamian;
  if (slug === "pearl-river" || slug === "yum-cha") return slug === "yum-cha" ? photos.street : photos.hero;
  if (slug === "ceramics") return photos.kiln;
  if (slug === "lion-dance") return photos.lionDance;
  if (slug === "huaqiangbei") return photos.huaqiangbei;
  if (slug === "design-district") return photos.skyline;
  if (slug === "historic-centre") return photos.macau;
  return cityPhoto(city);
}
