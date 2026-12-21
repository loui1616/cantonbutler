import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { guidePhoto } from "@/data/photos";
import { guideCategories, site } from "@/data/site";
import { formatDate, getGuide, getGuides } from "@/lib/content";
import { breadcrumbJson } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getGuides().map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const photo = guidePhoto(guide.slug);
  return pageMeta({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}/`,
    image: photo ?? undefined,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const category = guideCategories.find((item) => item.name === guide.category);
  const photo = guidePhoto(guide.slug);
  const url = `${site.url}/guides/${guide.slug}/`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          dateModified: guide.updated,
          mainEntityOfPage: url,
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <JsonLd
        data={breadcrumbJson([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/" },
          { name: guide.title, path: `/guides/${guide.slug}/` },
        ])}
      />
      <article className="mx-auto max-w-[760px] px-6 pb-20 pt-12 lg:pt-16">
        <header>
          <Link
            href={category ? `/guides/#${category.id}` : "/guides/"}
            className="link-quiet text-[12px] uppercase tracking-[0.14em] text-stone"
          >
            {guide.category}
          </Link>
          <h1 className="mt-4 max-w-[18em] text-[clamp(36px,4vw,56px)] leading-[1.1]">{guide.title}</h1>
          <p className="mt-6 max-w-[68ch] border-l-2 border-brass pl-5">{guide.description}</p>
          <p className="mt-4 text-sm text-stone">Updated {formatDate(guide.updated)}</p>
        </header>
        {photo ? (
          <figure className="mt-10">
            <img
              src={photo.src}
              alt={photo.alt}
              className={guide.slug === "xiangyunsha" ? "h-auto w-full" : "aspect-[3/2] w-full object-cover"}
            />
            <figcaption className="mt-3 text-[11px] text-stone">
              {photo.place} · {photo.credit}
            </figcaption>
          </figure>
        ) : null}
        <div className="mt-10">
          <Markdown source={guide.content} />
        </div>
      </article>
      <ClosingCta body="If you want this planned into a trip in Guangzhou, Foshan, Shenzhen, or Macau, write with the dates and the city." />
    </>
  );
}
