import { PageHeader } from "@/components/page-header";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms",
  description: "How Canton Butler fees and bookings work, and what you pay directly.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="Terms"
        lede="These terms are the working agreement for a trip booked with Canton Butler. The fee you confirm in the chat is the fee. You pay restaurants, tickets, hotels, and transport directly."
      />
      <div className="butler-prose mx-auto max-w-[1120px] px-6 pb-20">
        <h2>The service</h2>
        <p>
          Canton Butler plans trips, hosts days, and handles remote support in Guangzhou, Foshan, Shenzhen, and Macau. We do not work in Hong Kong.
        </p>
        <h2>Fees</h2>
        <p>
          The published fee is the butler fee. You pay shops, restaurants, tickets, and hotels directly, at their prices.
        </p>
        <h2>Confirming a booking</h2>
        <p>
          A date is confirmed only in the WhatsApp chat, after the fee is stated. We aim to reply within 24 hours. A date is not held before both sides have agreed.
        </p>
        <h2>Changes</h2>
        <p>
          If you need to move a day, say so as early as you can. Work that has already been delivered is billed. A day that has not started is settled in the same thread before you pay, so the number does not change afterwards.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms go to <a className="link-quiet" href={`mailto:${site.email}`}>{site.email}</a>
          {site.whatsappE164 ? (
            <>
              , or WhatsApp{" "}
              <a className="link-quiet" href={`https://wa.me/${site.whatsappE164}`} target="_blank" rel="noreferrer">
                {site.whatsappDisplay}
              </a>
            </>
          ) : null}
          {"."}
        </p>
      </div>
    </>
  );
}
