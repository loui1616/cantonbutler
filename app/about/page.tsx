import { ClosingCta } from "@/components/closing-cta";
import { JsonLd } from "@/components/json-ld";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "The person who shows up",
  description:
    "Canton Butler is a named host in Guangdong. The standard can be practiced by another local host later. Today, the host is here.",
  path: "/about/",
  image: photos.shamian,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "The person who shows up",
          description:
            "Canton Butler is a named host in Guangdong. The standard can be practiced by another local host later. Today, the host is here.",
          url: `${site.url}/about/`,
          mainEntity: { "@id": `${site.url}/#organization` },
        }}
      />
      <header className="relative -mt-16 min-h-[74vh] lg:-mt-[72px]">
        <img src={photos.shamian.src} alt={photos.shamian.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="scrim-hero absolute inset-0" />
        <div className="relative mx-auto flex min-h-[74vh] max-w-[1120px] flex-col justify-end px-6 py-14">
          <p className="text-[12px] uppercase tracking-[0.22em] text-ink/75">About</p>
          <h1 className="mt-4 max-w-[12em] text-[clamp(44px,6vw,80px)] leading-[0.96]">The person who shows up</h1>
          <p className="mt-5 max-w-[42rem] text-[18px] leading-[1.6] text-ink/85">
            You book a named host, and that host is the person who arrives. Today the host works in Guangdong, across Guangzhou, Foshan, Shenzhen, and Macau. The name and a photograph are sent before you pay.
          </p>
          <p className="mt-6 text-[11px] text-ink/50">
            {photos.shamian.place} · {photos.shamian.credit}
          </p>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1120px] items-start gap-10 px-6 py-16 lg:grid-cols-12">
        <div className="max-w-[62ch] lg:col-span-7">
          <h2 className="text-[28px] leading-[1.2]">Why this exists</h2>
          <p className="mt-4">
            A Canton trip stalls in ordinary places: a payment screen, a reservation that lives in a mini-program, a taxi rank, a menu. The useful person is the one standing next to you, who already knows which studio opens on Tuesday and which shop price is the real one.
          </p>
          <p className="mt-4">
            Canton Butler sells that presence for a published fee. The venues keep their own prices.
          </p>
          <p className="mt-4">
            The guides do a second job. They introduce places across Guangdong and the Greater Bay, and, one page at a time, places elsewhere in China that are worth the journey. A guide can exist before a host does.
          </p>
          <h2 className="mt-12 text-[28px] leading-[1.2]">The standard</h2>
          <p className="mt-4">
            Another hosted city opens when a named host can keep the same fee, the same kind of photograph, and the same WhatsApp thread. Canton Butler keeps the client. The host on the ground is introduced by name before you pay. Until that person exists, there is no experience page and no day rate for their city.
          </p>
          <p className="mt-4">Hong Kong is outside the service area. The train in from Hong Kong is a guide, and a plan, not a promise that the host works there.</p>
        </div>
      </section>
      <ClosingCta body="If you want the host for a day, or a plan before you fly, write on WhatsApp. You will know who is answering." />
    </>
  );
}
