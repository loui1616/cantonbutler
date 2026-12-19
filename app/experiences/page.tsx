import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PlaceCard } from "@/components/place-card";
import { cityPhoto } from "@/data/photos";
import { citiesForHome, site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experiences in Canton",
  description:
    "A curated collection of days in Guangzhou, Foshan, Shenzhen, and Macau, arranged with a Canton Butler host.",
  path: "/experiences/",
});

export default function ExperiencesPage() {
  const cities = citiesForHome();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Experiences in Canton",
          url: `${site.url}/experiences/`,
          description:
            "A curated collection of days in Guangzhou, Foshan, Shenzhen, and Macau, arranged with a host.",
          isPartOf: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageHeader
        eyebrow="Experiences"
        title="Experiences in Canton"
        lede="A curated collection of days in Guangzhou, Foshan, Shenzhen, and Macau. Each one is an outing we arrange with a host, with the venue paid by you and the butler fee published separately. Foshan is where a Canton trip becomes specific."
      />
      <section className="grid gap-1.5 pb-1.5 lg:grid-cols-6">
        {cities.map((city) => (
          <PlaceCard
            key={city.slug}
            href={`/experiences/${city.slug}/`}
            photo={cityPhoto(city.slug)}
            kicker={city.name}
            title={city.homeNote}
            note={city.menu}
            className={city.slug === "foshan" ? "min-h-[78vh] lg:col-span-6" : "min-h-[58vh] lg:col-span-2"}
          />
        ))}
      </section>
    </>
  );
}
