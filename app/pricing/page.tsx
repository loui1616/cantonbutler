import { ClosingCta } from "@/components/closing-cta";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { SampleDay } from "@/components/sample-day";
import { faqs, priceMovers, site, usd } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Prices and fees",
  description:
    "Published fees in US dollars: a day butler from $300, trip design from $150, and remote support at $79. You pay your own restaurants, tickets, and hotels, and the host's accompanying costs.",
  path: "/pricing/",
});

const rows = [
  {
    name: "Trip design",
    fee: `${usd(site.prices.tripDesign.from)}–${usd(site.prices.tripDesign.to)}`,
    unit: "once",
    note: "Depends on how long the trip is and how many bookings we make.",
  },
  {
    name: "Day butler",
    fee: `${usd(site.prices.dayButler.from)}–${usd(site.prices.dayButler.to)}`,
    unit: "a day",
    note: "Depends on the city, the length of the day, and the size of the party.",
  },
  {
    name: "Remote support",
    fee: usd(site.prices.remote.amount),
    unit: "one problem",
    note: "A flat fee. A second problem is another $79.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <PageHeader
        eyebrow="Pricing"
        title="Prices"
        lede="The butler fee is published here, in US dollars. You pay your own shops, restaurants, tickets, hotels, and transport. You also pay the host's accompanying ticket, train, or meal for that day. We tell you those amounts when the day is confirmed."
      />
      <section className="mx-auto max-w-[1120px] px-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="text-[12px] uppercase tracking-[0.14em] text-stone">
                <th className="border-b border-line py-3 font-medium">Service</th>
                <th className="border-b border-line py-3 font-medium">Fee</th>
                <th className="border-b border-line py-3 font-medium">What changes the price</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name}>
                  <th className="border-b border-line py-6 text-left font-serif text-2xl font-medium text-ink">
                    {row.name}
                  </th>
                  <td className="border-b border-line py-6 align-top">
                    <span className="font-serif text-3xl text-ink">{row.fee}</span>
                    <span className="mt-1 block text-sm text-stone">{row.unit}</span>
                  </td>
                  <td className="border-b border-line py-6 align-top text-ink-soft">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mx-auto max-w-[1120px] px-6 py-16">
        <h2 className="text-[28px] leading-[1.2] lg:text-[32px]">What changes the price</h2>
        <ul className="mt-8 max-w-[68ch] border-t border-line">
          {priceMovers.map((item) => (
            <li key={item} className="border-b border-line py-4">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-[1120px] px-6 pb-8">
        <h2 className="text-[28px] leading-[1.2] lg:text-[32px]">One day in Foshan</h2>
        <div className="mt-8">
          <SampleDay />
        </div>
      </section>
      <section className="mx-auto max-w-[1120px] px-6 py-16">
        <h2 className="text-[28px] leading-[1.2] lg:text-[32px]">Common questions</h2>
        <div className="mt-8">
          <FaqList items={faqs} />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
