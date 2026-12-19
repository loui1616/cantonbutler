import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { JsonLd } from "@/components/json-ld";
import { cityPhoto } from "@/data/photos";
import { cities } from "@/data/site";
import { getExperiences } from "@/lib/content";
import { breadcrumbJson } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { city: slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) return {};
  return pageMeta({
    title: city.h1,
    description: city.lede,
    path: `/experiences/${city.slug}/`,
    image: cityPhoto(city.slug),
  });
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) notFound();
  const experiences = getExperiences().filter((item) => item.city === city.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJson([
          { name: "Home", path: "/" },
          { name: "Experiences", path: "/experiences/" },
          { name: city.name, path: `/experiences/${city.slug}/` },
        ])}
      />
      <header className="relative -mt-16 min-h-[78vh] lg:-mt-[72px]">
        <img src={cityPhoto(city.slug).src} alt={cityPhoto(city.slug).alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="scrim-hero absolute inset-0" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-[1120px] flex-col justify-end px-6 py-14">
          <Link href="/experiences/" className="link-quiet text-[12px] uppercase tracking-[0.22em] text-ink/75">
            Experiences
          </Link>
          <h1 className="mt-4 max-w-[12em] text-[clamp(44px,6vw,80px)] leading-[0.96]">{city.h1}</h1>
          <p className="mt-5 max-w-[42rem] text-[18px] leading-[1.6] text-ink/85">{city.lede}</p>
          <p className="mt-6 text-[11px] text-ink/50">
            {cityPhoto(city.slug).place} · {cityPhoto(city.slug).credit}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-[1120px] px-6">
        <ul className="mt-4 border-t border-line">
          {experiences.map((item) => (
            <li key={item.slug} className="border-b border-line">
              <Link
                href={`/experiences/${item.city}/${item.slug}/`}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-serif text-2xl text-ink">{item.title}</span>
                <span className="text-sm text-stone">
                  {item.duration} · {item.area}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="py-8">
          <Link href={`/places/${city.slug}/`} className="link-quiet text-ink">
            The {city.name} city guide
          </Link>
        </p>
      </div>
      <ClosingCta body={`Tell us if you want this city as a day with a host. ${city.name} is quoted from the day rate before you pay.`} />
    </>
  );
}
