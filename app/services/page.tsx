import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { photos } from "@/data/photos";
import { servicePages } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Day butler, trip design, and remote support",
  description:
    "Three ways to hire Canton Butler: a host for the day from $300, a planned trip from $150, or remote help for $79.",
  path: "/services/",
});

export default function ServicesPage() {
  const ordered = ["day-butler", "trip-design", "remote-support"]
    .map((slug) => servicePages.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: servicePages.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: `${site.url}${service.href}`,
          })),
        }}
      />
      <PageHeader
        eyebrow="Services"
        title="What we do"
        lede="Three ways to hire us. A day butler stays with you for the day. Trip design plans and books the journey before you leave. Remote support handles one problem before you fly, and stays on WhatsApp while you are here."
      />
      <section className="grid gap-1.5 pb-16">
        {ordered.map((service) => {
          const photo = service.slug === "day-butler" ? photos.street : service.slug === "trip-design" ? photos.chen : null;
          return (
            <Link
              key={service.slug}
              href={service.href}
              className={`group relative block overflow-hidden ${photo ? "min-h-[58vh] bg-abyss" : "min-h-[280px] bg-paper"}`}
            >
              {photo ? (
                <>
                  <img src={photo.src} alt="" className="photo-zoom absolute inset-0 h-full w-full object-cover" />
                  <div className="scrim-card absolute inset-0" />
                </>
              ) : null}
              <div className={`relative flex h-full flex-col justify-end px-6 py-10 ${photo ? "min-h-[58vh]" : "min-h-[280px]"} mx-auto max-w-[1120px]`}>
                <p className="text-[12px] uppercase tracking-[0.22em] text-brass">
                  {service.slug === "day-butler" ? "The main service" : "Service"}
                </p>
                <h2 className="mt-3 text-[clamp(36px,4vw,64px)] leading-none">{service.title}</h2>
                <p className="mt-4 font-serif text-4xl text-ink">{service.price}</p>
                <p className="mt-4 max-w-[40rem] text-ink/85">{service.lede}</p>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
