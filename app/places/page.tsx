import Link from "next/link";
import { ClosingCta } from "@/components/closing-cta";
import { getPlaces } from "@/lib/places";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "City guides",
  description:
    "City guides for Guangzhou, Foshan, Shenzhen, and Macau, and later for other cities on the map. A guide is not a hosted day unless the city is one a host works in.",
  path: "/places/",
});

export default function PlacesPage() {
  const places = getPlaces();

  return (
    <>
      <header className="mx-auto max-w-[1120px] px-6 pt-12 lg:pt-16">
        <p className="text-[12px] uppercase tracking-[0.14em] text-stone">City guides</p>
        <h1 className="mt-4 max-w-[14em] text-[clamp(36px,4vw,56px)] leading-[1.1]">Open a city from the map</h1>
        <p className="mt-6 max-w-[42rem] text-[18px] leading-[1.65]">
          Each published city has its own guide: historic places, food, culture, souvenirs, events, shopping, museums, hotels, and hospitals, written as those sections are ready. A city that is not ready yet says coming soon. A host works in Guangzhou, Foshan, Shenzhen, and Macau.
        </p>
      </header>
      <div className="mx-auto max-w-[1120px] px-6">
        <ul className="mt-10 border-t border-line">
          {places.map((place) => (
            <li key={place.slug} className="border-b border-line">
              <Link href={`/places/${place.slug}/`} className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="font-serif text-2xl text-ink">{place.title}</span>
                <span className="text-sm text-stone">{place.hosted ? "Hosted city" : "Guide"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ClosingCta body="If you want one of the hosted cities as a day with a host, write with the dates and the city." />
    </>
  );
}
