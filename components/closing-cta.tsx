import { CtaButton } from "@/components/cta-button";

export function ClosingCta({
  title = "Plan the trip on WhatsApp",
  body = "Tell us the dates, the city, and whether you want a day with a host, a planned trip, or help before you fly.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1120px] px-6 py-20 lg:py-28">
      <h2 className="max-w-[12em] text-[clamp(36px,4vw,60px)] leading-[1.02]">{title}</h2>
      <p className="mt-4 max-w-[42rem] text-[18px] leading-[1.65] text-ink-soft">{body}</p>
      <div className="mt-8">
        <CtaButton />
      </div>
      </div>
    </section>
  );
}
