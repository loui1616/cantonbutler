import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { experiencePhoto } from "@/data/photos";
import { cities, site } from "@/data/site";
import { formatDate, getExperience, getExperiences } from "@/lib/content";
import { breadcrumbJson } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ city: string; slug: string }> };

export function generateStaticParams() {
  return getExperiences().map((item) => ({ city: item.city, slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { city, slug } = await params;
  const experience = getExperience(city, slug);
  if (!experience) return {};
  return pageMeta({
    title: experience.title,
    description: experience.description,
    path: `/experiences/${experience.city}/${experience.slug}/`,
    image: experiencePhoto(experience.city, experience.slug),
  });
}

export default async function ExperiencePage({ params }: Props) {
  const { city, slug } = await params;
  const experience = getExperience(city, slug);
  if (!experience) notFound();
  const cityMeta = cities.find((item) => item.slug === experience.city);
  const photo = experiencePhoto(experience.city, experience.slug);
  const url = `${site.url}/experiences/${experience.city}/${experience.slug}/`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: experience.title,
          description: experience.description,
          url,
          provider: { "@id": `${site.url}/#organization` },
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: site.prices.dayButler.from,
            description: "Butler day rate. Venue charges are paid separately by the guest.",
            url: `${site.url}/pricing/`,
          },
        }}
      />
      <JsonLd
        data={breadcrumbJson([
          { name: "Home", path: "/" },
          { name: "Experiences", path: "/experiences/" },
          { name: cityMeta?.name ?? experience.city, path: `/experiences/${experience.city}/` },
          { name: experience.title, path: `/experiences/${experience.city}/${experience.slug}/` },
        ])}
      />
      <header className="relative -mt-16 min-h-[74vh] lg:-mt-[72px]">
        <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="scrim-hero absolute inset-0" />
        <div className="relative mx-auto flex min-h-[74vh] max-w-[1120px] flex-col justify-end px-6 py-14">
          <Link
            href={`/experiences/${experience.city}/`}
            className="link-quiet text-[12px] uppercase tracking-[0.22em] text-ink/75"
          >
            {cityMeta?.name}
          </Link>
          <h1 className="mt-4 max-w-[14em] text-[clamp(42px,5.5vw,76px)] leading-[0.98]">{experience.title}</h1>
          <p className="mt-5 max-w-[40rem] border-l-2 border-brass pl-5 text-[18px] leading-[1.6] text-ink/88">
            {experience.description}
          </p>
          <p className="mt-4 text-sm text-ink/60">Updated {formatDate(experience.updated)}</p>
          <p className="mt-4 text-[11px] text-ink/50">
            {photo.place} · {photo.credit}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-[1120px] px-6">
        <dl className="mt-8 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
          <div>
            <dt className="text-[12px] uppercase tracking-[0.14em] text-stone">Time</dt>
            <dd className="mt-2">{experience.duration}</dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-[0.14em] text-stone">Area</dt>
            <dd className="mt-2">{experience.area}</dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-[0.14em] text-stone">Price</dt>
            <dd className="mt-2">{experience.priceBand}</dd>
          </div>
        </dl>
        <div className="py-12">
          <Markdown source={experience.content} />
        </div>
      </div>
      <ClosingCta body="This outing sits inside a butler day. Tell us the date and we will quote it from the day rate." />
    </>
  );
}
