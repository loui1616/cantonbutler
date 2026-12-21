import Link from "next/link";
import { ClosingCta } from "@/components/closing-cta";
import { CtaButton } from "@/components/cta-button";
import { photos, type Photo } from "@/data/photos";
import type { ServicePage } from "@/data/services";
import { servicePages } from "@/data/services";

const servicePhotos: Record<string, Photo> = {
  "day-butler": photos.street,
  "trip-design": photos.chen,
};

function ServiceStill({ photo }: { photo: Photo }) {
  return (
    <figure className="relative h-[46vh] min-h-[280px] overflow-hidden bg-abyss">
      <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-abyss/80 to-transparent px-6 py-3 text-[11px] text-ink/70">
        {photo.place} · {photo.credit}
      </figcaption>
    </figure>
  );
}

export function ServiceView({ service }: { service: ServicePage }) {
  const others = servicePages.filter((item) => item.slug !== service.slug);
  return (
    <>
      <header className="mx-auto max-w-[1120px] px-6 pb-10 pt-12 lg:pt-16">
        <Link href="/services/" className="link-quiet text-[12px] uppercase tracking-[0.14em] text-stone">
          Services
        </Link>
        <h1 className="mt-4 max-w-[12em] text-[clamp(36px,4vw,56px)] leading-[1.1]">{service.title}</h1>
        {service.emphasis ? (
          <p className="mt-6 max-w-[68ch] border-l-2 border-brass pl-5 text-[18px] leading-[1.65]">{service.emphasis}</p>
        ) : null}
        <p className="mt-6 max-w-[68ch] text-[18px] leading-[1.65] text-ink-soft">{service.lede}</p>
        <p className="mt-8 font-serif text-[40px] leading-none text-ink">{service.price}</p>
        <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-stone">{service.priceNote}</p>
        <div className="mt-8">
          <CtaButton />
        </div>
      </header>
      {servicePhotos[service.slug] ? (
        <ServiceStill photo={servicePhotos[service.slug]} />
      ) : null}
      <section className="mx-auto grid max-w-[1120px] gap-12 px-6 py-8 lg:grid-cols-2">
        <div>
          <h2 className="text-[28px] leading-[1.2]">What is included</h2>
          <ul className="mt-6 space-y-3 border-t border-line">
            {service.included.map((item) => (
              <li key={item} className="border-b border-line py-3">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[28px] leading-[1.2]">What is not included</h2>
          <ul className="mt-6 space-y-3 border-t border-line">
            {service.excluded.map((item) => (
              <li key={item} className="border-b border-line py-3 text-stone">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-[1120px] px-6 py-16">
        <h2 className="text-[28px] leading-[1.2] lg:text-[32px]">How it works</h2>
        <ol className="mt-8 border-t border-line">
          {service.steps.map((step, index) => (
            <li key={step.title} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[4rem_1fr]">
              <span className="font-serif text-[28px] leading-none text-ink">0{index + 1}</span>
              <div>
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-[62ch] text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-[1120px] px-6 pb-8">
        <h2 className="text-[28px] leading-[1.2]">What changes the price</h2>
        <ul className="mt-6 max-w-[68ch] space-y-3">
          {service.movers.map((item) => (
            <li key={item} className="border-t border-line pt-3">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-stone">
          Also see{" "}
          {others.map((item, index) => (
            <span key={item.slug}>
              {index > 0 ? " and " : null}
              <Link href={item.href} className="link-quiet text-ink">
                {item.title.toLowerCase()}
              </Link>
              {index === others.length - 1 ? "." : null}
            </span>
          ))}
        </p>
      </section>
      <ClosingCta />
    </>
  );
}
