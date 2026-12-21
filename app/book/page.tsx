import QRCode from "qrcode";
import { BookJump } from "@/components/book-jump";
import { site, whatsappUrl } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Chat on WhatsApp",
  description: "Open WhatsApp and write to Canton Butler.",
  path: "/book/",
  index: false,
});

export default async function BookPage() {
  const href = whatsappUrl();
  const target = href || `${site.url}/book/`;
  const svg = await QRCode.toString(target, {
    type: "svg",
    margin: 1,
    color: { dark: "#0C1214", light: "#F3EEE6" },
  });

  return (
    <>
      {href ? <BookJump href={href} /> : null}
      <header className="mx-auto max-w-[1120px] px-6 pb-10 pt-12 lg:pt-16">
        <p className="text-[12px] uppercase tracking-[0.14em] text-stone">Book</p>
        <h1 className="mt-4 max-w-[12em] text-[clamp(36px,4vw,56px)] leading-[1.1]">Chat on WhatsApp</h1>
        <p className="mt-6 max-w-[68ch]">
          This page opens WhatsApp with a note to Canton Butler. The number is {site.whatsappDisplay}. You can scan the code with your phone, or write to {site.email}. We reply within 24 hours.
        </p>
      </header>
      <section className="mx-auto grid max-w-[1120px] gap-10 px-6 pb-20 lg:grid-cols-[1fr_220px]">
        <div>
          <p id="message" className="border border-line bg-paper p-6 text-ink">
            {site.whatsappPrefill}
          </p>
          <div className="mt-8">
            {href ? (
              <a className="btn-brass" href={href}>
                Chat on WhatsApp
              </a>
            ) : (
              <a className="btn-brass" href="#message">
                Chat on WhatsApp
              </a>
            )}
          </div>
          <p className="mt-4 max-w-[52ch] text-sm text-stone">
            WhatsApp · {site.whatsappDisplay}
            {" · "}
            <a className="link-quiet" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <div
            className="w-44 border border-line bg-ivory p-3 [&_svg]:h-auto [&_svg]:w-full"
            aria-label="QR code for the booking link"
            dangerouslySetInnerHTML={{ __html: svg.replace(/<\?xml.*?\?>/, "") }}
          />
          <p className="mt-3 text-sm text-stone">Scan to open the same chat.</p>
        </div>
      </section>
    </>
  );
}
