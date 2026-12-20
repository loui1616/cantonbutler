import Link from "next/link";
import type { ReactNode } from "react";
import { cities, services, site, whatsappUrl } from "@/data/site";

const year = new Date().getFullYear();

const useful = [
  { href: "/experiences/", label: "Experiences" },
  { href: "/guides/", label: "Guides" },
  { href: "/guides/greater-bay/", label: "Greater Bay" },
  { href: "/guides/china-visa/", label: "Visas" },
  { href: "/guides/entering-china/", label: "Entering China" },
  { href: "/guides/alipay-for-foreigners/", label: "Paying in China" },
  { href: "/guides/climate/", label: "Climate" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-abyss text-ink">
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-[calc(2.5rem+var(--float-bottom))] lg:pt-20 lg:pb-10">
        <p className="max-w-[14em] font-serif text-[clamp(36px,4.5vw,56px)] font-medium leading-[0.96] tracking-[-0.02em]">
          {site.tagline}
        </p>
        <p className="mt-5 max-w-[40rem] text-[16px] leading-relaxed text-ink-soft">{site.entitySentence}</p>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <Column title="Services">
            {services.map((service) => (
              <RowLink key={service.slug} href={service.href}>
                {service.name}
              </RowLink>
            ))}
            <RowLink href="/pricing/">Pricing</RowLink>
            {whatsappUrl() ? (
              <a
                className="group flex items-center gap-3 border-b border-line py-3 text-[15px] text-ink"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <Mark />
                <span className="transition-colors group-hover:text-brass-deep">WhatsApp</span>
              </a>
            ) : (
              <RowLink href="/book/">WhatsApp</RowLink>
            )}
          </Column>

          <Column title="Useful info">
            {useful.map((item) => (
              <RowLink key={item.href} href={item.href}>
                {item.label}
              </RowLink>
            ))}
          </Column>

          <Column title="Contact">
            <p className="border-b border-line py-3 text-sm leading-relaxed text-stone">A host works in</p>
            {cities.map((city) => (
              <RowLink key={city.slug} href={`/experiences/${city.slug}/`}>
                {city.name}
              </RowLink>
            ))}
            <RowLink href="/about/">About</RowLink>
            <a className="group flex items-center gap-3 border-b border-line py-3 text-[15px] text-ink" href={`mailto:${site.email}`}>
              <Mark />
              {site.email}
            </a>
            {whatsappUrl() ? (
              <a
                className="group flex items-center gap-3 border-b border-line py-3 text-[15px] text-ink"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <Mark />
                WhatsApp · {site.whatsappDisplay}
              </a>
            ) : null}
          </Column>

          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink">Social</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {socialLinks().map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink hover:border-brass hover:text-brass"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                    >
                      <item.Icon />
                    </a>
                  ) : (
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink"
                      aria-label={item.label}
                    >
                      <item.Icon />
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.16em] text-ink">Follow us on WeChat</p>
            <a
              className="mt-4 block w-40 bg-white p-2"
              href={site.wechatUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Scan to add ${site.wechatName} on WeChat`}
            >
              <img src={site.wechatQr} alt={`WeChat QR code for ${site.wechatName}`} className="h-auto w-full" />
            </a>
            <p className="mt-3 text-sm text-stone">Scan to add {site.wechatName} on WeChat</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone">
            <p>© {year} Canton Butler</p>
            <Link href="/terms/" className="hover:text-ink">
              Terms
            </Link>
            <Link href="/privacy/" className="hover:text-ink">
              Privacy
            </Link>
          </div>
          <ul className="flex flex-wrap gap-3 lg:justify-end">
            <Pay name="Alipay">
              <AlipayMark />
            </Pay>
            <Pay name="PayPal">
              <PayPalMark />
            </Pay>
            <Pay name="WeChat Pay">
              <WeChatPayMark />
            </Pay>
            <Pay name="Payoneer">
              <PayoneerMark />
            </Pay>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink">{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function RowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group flex items-center gap-3 border-b border-line py-3 text-[15px] text-ink">
      <Mark />
      <span className="transition-colors group-hover:text-brass-deep">{children}</span>
    </Link>
  );
}

function Mark() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full border border-stone/70 text-stone transition-colors group-hover:border-brass group-hover:text-brass">
      <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
        <path d="M2 1.5 5.5 4 2 6.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}

function Pay({ name, children }: { name: string; children: ReactNode }) {
  return (
    <li className="flex h-11 items-center gap-2.5 border border-line px-3 text-sm text-ink">
      {children}
      {name}
    </li>
  );
}

function AlipayMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 15.5c1.6-2.2 3.2-4.6 4.2-7.2.3 2.4.2 4.2-.4 6.2 1.8.3 3.6.2 5.2-.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M7 10.5h7.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function PayPalMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 18 9.4 7h4.2a3.2 3.2 0 0 1 .4 6.4H11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10.2 18 11.6 8.2h3.6a2.8 2.8 0 0 1 .3 5.6H13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function WeChatPayMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="4" width="12" height="9" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="11" width="12" height="9" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PayoneerMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9.5 16.5V8h3.2a2.6 2.6 0 0 1 0 5.2H9.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8.5h2.2V5.8H14c-2.3 0-3.8 1.6-3.8 4v1.7H8v2.8h2.2V20h2.9v-5.7H16l.5-2.8h-3.4V9.9c0-.8.4-1.4 1.4-1.4z" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6.5" width="18" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11 10.2v3.6l3.4-1.8z" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M14.2 4.5c.4 2.2 1.8 3.7 4 4.1v2.5c-1.4-.1-2.7-.6-3.8-1.4v5.2c0 3-2.3 5.1-5.2 5.1S4 17.9 4 14.9s2.3-5.1 5.2-5.1c.3 0 .6 0 .9.1v2.7a2.6 2.6 0 0 0-.9-.2 2.5 2.5 0 1 0 2.5 2.5V4.5h2.5z"
        fill="currentColor"
      />
    </svg>
  );
}

function XiaohongshuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 9.5h8M8 12.5h8M8 15.5h5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function socialLinks() {
  return [
    { label: "Instagram", href: site.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: site.facebook, Icon: FacebookIcon },
    { label: "YouTube", href: site.youtube, Icon: YouTubeIcon },
    { label: "TikTok", href: site.tiktok, Icon: TikTokIcon },
    { label: "Xiaohongshu", href: site.xiaohongshu, Icon: XiaohongshuIcon },
  ];
}
