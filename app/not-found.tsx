import { CtaButton } from "@/components/cta-button";
import { PageHeader } from "@/components/page-header";

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="Canton Butler"
        title="This page is not on the map."
        lede="The trip is still available. Start from the services, or write to us on WhatsApp."
      />
      <div className="mx-auto max-w-[1120px] px-6 pb-20">
        <CtaButton />
      </div>
    </>
  );
}
