import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { guideCategories, site } from "@/data/site";
import { formatDate, getExperiences, getGuides } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Guides",
  description:
    "Full guides to food, hotels, hikes, visas, entry, paying, and climate, plus the Greater Bay. A host works in Guangzhou, Foshan, Shenzhen, and Macau.",
  path: "/guides/",
});

export default function GuidesPage() {
  const guides = getGuides();
  const experiences = getExperiences();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Guides",
          url: `${site.url}/guides/`,
          isPartOf: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageHeader
        eyebrow="Guides"
        title="Choose what to read"
        lede="Food, hotels, hikes, visas, the border, paying, and the weather are written as full guides. A host works in Guangzhou, Foshan, Shenzhen, and Macau. The other places are here so they can be found."
      />
      <div className="mx-auto max-w-[1120px] px-6 pb-20">
        <div>
          {guideCategories.map((category) => (
            <section key={category.id} id={category.id} className="mt-14 scroll-mt-24 first:mt-0">
              <h2 className="text-[32px] leading-none">{category.name}</h2>
              <p className="mt-3 text-sm text-stone">{category.blurb}</p>
              <ul className="mt-6 border-t border-line">
                {category.items.map((item) => {
                  const guide = guides.find((entry) => item.href === `/guides/${entry.slug}/`);
                  const experience = experiences.find((entry) => item.href === `/experiences/${entry.city}/${entry.slug}/`);
                  const title = guide?.title ?? experience?.title ?? item.label;
                  const description = guide?.description ?? experience?.description ?? "";
                  const meta = guide ? `Updated ${formatDate(guide.updated)}` : experience ? `${experience.duration} · with a host` : "";
                  return (
                    <li key={item.href} className="border-b border-line py-6">
                      <Link href={item.href} className="font-serif text-2xl text-ink">
                        {title}
                      </Link>
                      {description ? <p className="mt-3 max-w-[68ch] text-ink-soft">{description}</p> : null}
                      {meta ? <p className="mt-3 text-sm text-stone">{meta}</p> : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
