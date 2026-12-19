import { PageHeader } from "@/components/page-header";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy",
  description: "What Canton Butler receives when you write, and what the website stores.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy"
        lede="We receive what you choose to send, and we use it to plan and deliver the butler service. We do not sell it, and the site does not ask you to create an account."
      />
      <div className="butler-prose mx-auto max-w-[1120px] px-6 pb-20">
        <h2>What you send</h2>
        <p>
          Messages on WhatsApp, email to {site.email}, and notes you send on Instagram. That can include dates, cities, names of the people traveling, and the practical details a host needs.
        </p>
        <h2>What the website stores</h2>
        <p>
          The site is a set of static pages on Cloudflare. It uses Cloudflare Web Analytics, which does not build an advertising profile and does not ask for a cookie banner. There is no visitor login and no enquiry form.
        </p>
        <h2>How long it stays</h2>
        <p>
          Trip notes stay in the chat and the mailbox for as long as we need them to deliver the service and keep a record of what was agreed. You can ask us to delete a thread that is finished.
        </p>
        <h2>Contact</h2>
        <p>
          Privacy questions go to <a className="link-quiet" href={`mailto:${site.email}`}>{site.email}</a>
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
