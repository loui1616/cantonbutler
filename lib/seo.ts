import type { Metadata } from "next";
import { photos, type Photo } from "@/data/photos";
import { site } from "@/data/site";

export function pageMeta({
  title,
  description,
  path,
  index = true,
  image = photos.hero,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  image?: Photo;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.src],
    },
  };
}
