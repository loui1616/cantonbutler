import Link from "next/link";
import { preload } from "react-dom";
import { CtaButton } from "@/components/cta-button";
import { HeroPosters } from "@/components/hero-posters";
import { JsonLd } from "@/components/json-ld";
import { PlaceCard } from "@/components/place-card";
import { SampleDay } from "@/components/sample-day";
import { ServiceBoard } from "@/components/service-board";
import { photos } from "@/data/photos";
import { posters } from "@/data/posters";
import { citiesForHome, frictions, site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Private Butler in Guangzhou, Foshan, Shenzhen & Macau · Canton Butler",
  description:
    "A private butler in Guangzhou, Foshan, Shenzhen, and Macau. A host handles payments, bookings, translation, and the route, from $300 a day.",
  path: "/",
  absoluteTitle: true,
});

const cityImages = {
  foshan: photos.foshan,
  guangzhou: photos.shamian,
  shenzhen: photos.skyline,
  macau: photos.macau,
} as const;

export default function HomePage() {
  const cities = citiesForHome();
  const foshan = cities.find((city) => city.slug === "foshan");
  const others = cities.filter((city) => city.slug !== "foshan");
  preload(posters[0].photo.src, { as: "image", fetchPriority: "high" });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: posters[0].h1.replace(/\.$/, ""),
          description:
            "A private butler in Guangzhou, Foshan, Shenzhen, and Macau. A host handles payments, bookings, translation, and the route, from $300 a day.",
          url: `${site.url}/`,
          isPartOf: { "@id": `${site.url}/#organization` },
        }}
      />
      <HeroPosters />

      {foshan ? (
        <PlaceCard
          href={`/experiences/${foshan.slug}/`}
          photo={photos.foshan}
          kicker="Foshan"
          title={foshan.homeNote}
          note={foshan.menu}
          className="min-h-[82vh]"
        />
      ) : null}

      <section className="grid gap-1.5 lg:grid-cols-3">
        {others.map((city) => (
          <PlaceCard
            key={city.slug}
            href={`/experiences/${city.slug}/`}
            photo={cityImages[city.slug as keyof typeof cityImages]}
            kicker={city.name}
            title={city.homeNote}
            note={city.menu}
            className="min-h-[62vh] lg:min-h-[70vh]"
          />
        ))}
      </section>

      <ServiceBoard />

      <section className="border-y border-line">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:py-24">
          <h2 className="max-w-[12em] text-[clamp(36px,4.5vw,64px)] leading-[1.02]">What we take off your hands</h2>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {frictions.map((item) => (
              <article key={item.id}>
                <p className="font-serif text-[42px] leading-none text-brass">{item.index}</p>
                <h3 className="mt-4 text-[28px] leading-none">{item.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{item.body}</p>
                <Link href={item.href} className="link-quiet mt-5 inline-block text-sm text-ink">
                  {item.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <div className="relative min-h-[420px] overflow-hidden bg-abyss">
            <img src={photos.kiln.src} alt={photos.kiln.alt} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <p className="mt-3 text-[11px] text-stone">
            {photos.kiln.place} · {photos.kiln.credit}
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="max-w-[10em] text-[clamp(36px,4vw,60px)] leading-[1.02]">What a day costs</h2>
          <p className="mt-5 max-w-[42rem] text-ink-soft">
            The figure is the day rate for two adults in Foshan. Your meals and tickets are paid at the venue. The host&apos;s own ticket or meal for that day, if needed, is paid separately.
          </p>
          <div className="mt-8">
            <SampleDay linked />
          </div>
        </div>
      </section>

      <section className="relative min-h-[70vh]">
        <img src={photos.chen.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="scrim-hero absolute inset-0" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-[1280px] flex-col justify-end px-6 py-16 lg:py-20">
          <h2 className="max-w-[12em] text-[clamp(40px,5vw,72px)] leading-[0.98]">You will know who arrives</h2>
          <p className="mt-5 max-w-[38rem] text-[18px] leading-[1.6] text-ink/88">
            When the day is confirmed, we tell you who is coming and which languages they speak. Hosts change with the date. The work stays in Guangzhou, Foshan, Shenzhen, and Macau. One WhatsApp thread.
          </p>
          <Link href="/about/" className="link-quiet mt-6 inline-block text-sm text-ink">
            About the day
          </Link>
          <p className="mt-8 text-[11px] text-ink/50">
            {photos.chen.place} · {photos.chen.credit}
          </p>
        </div>
      </section>

      <section className="relative min-h-[64vh]">
        <img
          src={photos.foshan.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />
        <div className="scrim-hero absolute inset-0" />
        <div className="relative mx-auto flex min-h-[64vh] max-w-[1280px] flex-col items-start justify-end px-6 py-16 lg:py-20">
          <h2 className="max-w-[12em] text-[clamp(40px,5vw,76px)] leading-[0.98]">Plan the trip on WhatsApp</h2>
          <p className="mt-5 max-w-[36rem] text-[18px] leading-[1.6] text-ink/88">
            Tell us the dates, the city, and whether you want a day with a host, a planned trip, or help before you fly. We reply within 24 hours.
          </p>
          <div className="mt-8">
            <CtaButton />
          </div>
        </div>
      </section>
    </>
  );
}
