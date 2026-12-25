import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { JsonLd } from "@/components/json-ld";
import { placeParams } from "@/data/place-slugs";
import { cityPhoto, photos, type Photo } from "@/data/photos";
import { areaServed, site } from "@/data/site";
import { formatDate, getGuide } from "@/lib/content";
import { cityGuideSlug, getPlace, placeCity, placeHub } from "@/lib/places";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const cityGalleries: Record<string, { photo: Photo; href: string; label: string }[]> = {
  guangzhou: [
    { photo: photos.guangzhouFood, href: "/guides/yum-cha-guide/", label: "Morning tea" },
    { photo: photos.fiveRams, href: "/guides/yuexiu-park-five-rams/", label: "Yuexiu Park" },
    { photo: photos.chen, href: "/guides/chen-clan-academy/", label: "Chen Clan Ancestral Hall" },
    { photo: photos.cantonTower, href: "/guides/canton-tower/", label: "Canton Tower" },
  ],
  macau: [
    { photo: photos.senado, href: "/guides/macau-historic-centre/", label: "Senado Square" },
    { photo: photos.amaTemple, href: "/guides/macau-in-one-day/", label: "A-Ma Temple" },
    { photo: photos.guiaLighthouse, href: "/guides/macau-in-one-day/", label: "Guia lighthouse" },
    { photo: photos.taipa, href: "/guides/taipa-old-town/", label: "Taipa Houses" },
  ],
  foshan: [
    { photo: photos.zumiao, href: "/guides/zumiao/", label: "Zumiao" },
    { photo: photos.liangyuan, href: "/guides/liangyuan-garden/", label: "Liangyuan" },
    { photo: photos.kiln, href: "/guides/nanfeng-kiln/", label: "Nanfeng kiln" },
    { photo: photos.lionDance, href: "/experiences/foshan/lion-dance/", label: "Lion dance" },
  ],
  shenzhen: [
    { photo: photos.huaqiangbei, href: "/guides/huaqiangbei/", label: "Huaqiangbei" },
    { photo: photos.nantou, href: "/guides/nantou-ancient-city/", label: "Nantou" },
    { photo: photos.dafen, href: "/guides/dafen-oil-painting-village/", label: "Dafen" },
    { photo: photos.shenzhenBay, href: "/guides/shenzhen-bay/", label: "Shenzhen Bay" },
  ],
};

export function generateStaticParams() {
  return placeParams;
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const city = placeCity(slug);
  if (!city) return {};
  const place = getPlace(slug);
  if (!place) {
    const guideSlug = cityGuideSlug(slug);
    const guide = guideSlug ? getGuide(guideSlug) : undefined;
    if (guide) {
      return pageMeta({
        title: city.name,
        description: guide.description,
        path: `/places/${slug}/`,
        index: false,
      });
    }
    return pageMeta({
      title: `${city.name} · Coming soon`,
      description: `The ${city.name} city guide is still being written. A host works in Guangzhou, Foshan, Shenzhen, and Macau.`,
      path: `/places/${slug}/`,
      index: false,
    });
  }
  return pageMeta({
    title: place.title,
    description: place.description,
    path: `/places/${place.slug}/`,
    image: place.hosted ? cityPhoto(place.slug) : undefined,
  });
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const city = placeCity(slug);
  if (!city) notFound();
  const place = getPlace(slug);
  const regionLabel = city.region === "municipal" ? "Municipality" : city.region === "autonomous" ? "Special administrative region" : city.region;

  if (!place) {
    const guideSlug = cityGuideSlug(slug);
    const publishedGuide = guideSlug ? getGuide(guideSlug) : undefined;
    return (
      <>
        <article className="mx-auto max-w-[760px] px-6 pb-16 pt-16 lg:pt-24">
          <p className="text-[12px] uppercase tracking-[0.14em] text-stone">{regionLabel}</p>
          <h1 className="mt-4 text-[clamp(44px,6vw,72px)] leading-[0.96]">{city.name}</h1>
          {publishedGuide ? (
            <>
              <p className="mt-6 max-w-[36rem] border-l-2 border-brass pl-5 text-[18px] leading-relaxed">
                The introduction is on{" "}
                <Link href={`/guides/${publishedGuide.slug}/`} className="link-quiet text-ink">
                  {publishedGuide.title}
                </Link>
                . A guide is not a hosted day. A host works in Guangzhou, Foshan, Shenzhen, and Macau.
              </p>
            </>
          ) : (
            <>
              <p className="mt-6 text-[13px] uppercase tracking-[0.16em] text-brass">Coming soon</p>
              <p className="mt-6 max-w-[36rem] border-l-2 border-brass pl-5 text-[18px] leading-relaxed">
                The city directory for {city.name} is still being written.
              </p>
              {city.name === "Hong Kong" ? (
                <p className="mt-6 max-w-[36rem]">
                  Hong Kong is outside the service area. The train into Canton is on{" "}
                  <Link href="/guides/hong-kong-high-speed-rail/" className="link-quiet text-ink">
                    Hong Kong by high-speed rail
                  </Link>
                  . The airport and the other crossings are on{" "}
                  <Link href="/guides/hong-kong-airport-to-guangdong/" className="link-quiet text-ink">
                    from Hong Kong airport into Guangdong
                  </Link>
                  .
                </p>
              ) : (
                <p className="mt-6 max-w-[36rem]">A host works in Guangzhou, Foshan, Shenzhen, and Macau.</p>
              )}
            </>
          )}
        </article>
        <ClosingCta body="If the trip is Guangzhou, Foshan, Shenzhen, or Macau, write with the dates." />
      </>
    );
  }

  const { intro, cards } = placeHub(place.content);
  const photo = place.hosted ? cityPhoto(place.slug) : null;
  const hosted = (areaServed as readonly string[]).includes(place.city);
  const url = `${site.url}/places/${place.slug}/`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: place.title,
          description: place.description,
          url,
          dateModified: place.updated,
          about: { "@type": "City", name: place.city },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <header className="under-header relative min-h-[52vh]">
        {photo ? <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" /> : null}
        <div className="scrim-hero absolute inset-0" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-[1120px] flex-col justify-end px-6 py-12">
          <Link href="/places/" className="link-quiet text-[12px] uppercase tracking-[0.22em] text-ink/75">
            City guides
          </Link>
          <h1 className="mt-3 max-w-[10em] text-[clamp(48px,6vw,84px)] leading-[0.92]">{place.title}</h1>
          <p className="mt-4 max-w-[34rem] text-[18px] leading-snug text-ink/85">{place.description}</p>
          {photo ? (
            <p className="mt-5 text-[11px] text-ink/50">
              {photo.place} · {photo.credit}
            </p>
          ) : null}
        </div>
      </header>
      {cityGalleries[place.slug] ? (
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-[1120px] gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {cityGalleries[place.slug].map((item) => (
              <Link key={item.href + item.label} href={item.href} className="group block">
                <img
                  src={item.photo.src}
                  alt={item.photo.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="mt-2 text-sm text-ink group-hover:text-brass">{item.label}</p>
                <p className="mt-1 text-[11px] text-stone">
                  {item.photo.place} · {item.photo.credit}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1120px] gap-10 px-6 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <p className="text-[12px] uppercase tracking-[0.16em] text-stone">Updated {formatDate(place.updated)}</p>
            <p className="mt-4 text-[18px] leading-relaxed">{intro}</p>
            {hosted ? (
              <Link href={`/experiences/${place.slug}/`} className="mt-6 inline-flex border border-line px-4 py-3 text-sm text-ink hover:border-brass">
                Hosted days in {place.city}
              </Link>
            ) : (
              <p className="mt-6 text-sm leading-relaxed text-stone">
                This page is a guide. A host works in Guangzhou, Foshan, Shenzhen, and Macau.
              </p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {cards.map((card) => (
              <article key={card.id} id={card.id} className="flex flex-col border border-line bg-paper p-5">
                <h2 className="font-serif text-[28px] leading-none">{card.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{card.summary}</p>
                {card.links.length ? (
                  <ul className="mt-4 border-t border-line">
                    {card.links.map((link) => (
                      <li key={`${card.id}-${link.href}`}>
                        <Link href={link.href} className="group flex items-center justify-between gap-3 border-b border-line py-3 text-[15px] text-ink">
                          <span className="group-hover:text-brass">{link.label}</span>
                          <span aria-hidden="true" className="text-stone group-hover:text-brass">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta
        body={
          hosted
            ? `Tell us if you want ${place.city} as a day with a host. We confirm the fee from the day rate before you pay.`
            : "This page is a guide. A host works in Guangzhou, Foshan, Shenzhen, and Macau."
        }
      />
    </>
  );
}
