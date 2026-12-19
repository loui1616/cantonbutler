import Link from "next/link";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { CtaButton } from "@/components/cta-button";
import { photos } from "@/data/photos";
import { cities, site } from "@/data/site";

const year = new Date().getFullYear();

export async function FooterExamples() {
  const wechatSvg = await QRCode.toString(site.wechatId, {
    type: "svg",
    margin: 1,
    color: { dark: "#0C1214", light: "#F3EEE6" },
  });
  const qr = wechatSvg.replace(/<\?xml.*?\?>/, "");

  return (
    <section className="mt-24 border-t border-line">
      <div className="mx-auto max-w-[880px] px-6 pt-16">
        <p className="text-[12px] uppercase tracking-[0.16em] text-stone">页脚</p>
        <h2 className="mt-3 max-w-[12em] text-[clamp(36px,5vw,56px)] leading-[0.96]">另外四种收法</h2>
        <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-ink-soft">
          页面最底下那一块，是现在上线的页脚。下面四版只画在这个示例页里，点城市名字会进现有页面。
        </p>
      </div>
      <div className="mt-14 flex flex-col">
        <Example name="地名海报" note="四座城的名字本身就是页脚。联系和版权缩在最后一条。">
          <NamesPoster qr={qr} />
        </Example>
        <Example name="照片收束" note="用一张已有的照片把页脚收成海报。拍摄者的名字留在画面上。">
          <PhotoClose />
        </Example>
        <Example name="对开" note="左边是那一句英文，右边一块深色纸，放微信和四座城。">
          <Split qr={qr} />
        </Example>
        <Example name="短栏" note="页脚只留一句和四个地名。现在这一版如果觉得太长，可以收到这么矮。">
          <ShortBar qr={qr} />
        </Example>
      </div>
    </section>
  );
}

function Example({ name, note, children }: { name: string; note: string; children: ReactNode }) {
  return (
    <article className="border-t border-line">
      <div className="mx-auto max-w-[880px] px-6 py-8">
        <h3 className="text-[32px] leading-none">{name}</h3>
        <p className="mt-3 max-w-[36rem] text-[16px] leading-relaxed text-stone">{note}</p>
      </div>
      {children}
    </article>
  );
}

function Qr({ svg, className }: { svg: string; className: string }) {
  return (
    <div
      className={className}
      aria-label={`WeChat QR code for ${site.wechatId}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

function NamesPoster({ qr }: { qr: string }) {
  return (
    <div className="bg-abyss text-ink">
      <div className="mx-auto max-w-[1280px] px-6 pt-10">
        <p className="text-[12px] uppercase tracking-[0.24em] text-brass">{site.tagline}</p>
        <ul className="mt-6 border-t border-line">
          {cities.map((city) => (
            <li key={city.slug} className="border-b border-line">
              <Link
                href={`/experiences/${city.slug}/`}
                className="group flex items-end justify-between gap-6 py-3 sm:py-5"
              >
                <span className="font-serif text-[clamp(44px,9vw,92px)] leading-[0.9] text-ink transition-colors group-hover:text-brass-deep">
                  {city.name}
                </span>
                <span className="mb-2 hidden max-w-[16rem] text-right text-sm leading-relaxed text-stone sm:block">
                  {city.menu}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-end justify-between gap-6 py-8">
          <div>
            <p className="font-serif text-[28px] leading-none">WeChat</p>
            <p className="mt-2 text-sm text-stone">ID · {site.wechatId}</p>
            <p className="mt-4 text-sm text-stone">© {year} Canton Butler</p>
          </div>
          <Qr svg={qr} className="w-20 shrink-0 bg-[#F3EEE6] p-1 [&_svg]:h-auto [&_svg]:w-full" />
        </div>
      </div>
    </div>
  );
}

function PhotoClose() {
  return (
    <div className="relative min-h-[70vh] bg-abyss text-ink">
      <img src={photos.chen.src} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_40%]" />
      <div className="scrim-hero absolute inset-0" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-[1280px] flex-col justify-end px-6 py-12">
        <p className="max-w-[10em] font-serif text-[clamp(44px,6vw,80px)] font-medium leading-[0.92] tracking-[-0.02em]">
          {site.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/experiences/${city.slug}/`}
              className="font-serif text-[clamp(26px,3vw,36px)] leading-none text-ink transition-colors hover:text-brass"
            >
              {city.name}
            </Link>
          ))}
        </div>
        <p className="mt-8 text-[11px] text-ink/60">
          {photos.chen.place} · {photos.chen.credit}
        </p>
      </div>
    </div>
  );
}

function Split({ qr }: { qr: string }) {
  return (
    <div className="grid bg-abyss text-ink lg:grid-cols-2">
      <div className="px-6 py-14 sm:px-10 lg:py-20">
        <p className="max-w-[9em] font-serif text-[clamp(42px,5vw,72px)] font-medium leading-[0.92] tracking-[-0.02em]">
          {site.tagline}
        </p>
        <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink-soft">{site.entitySentence}</p>
        <div className="mt-8">
          <CtaButton />
        </div>
      </div>
      <div className="border-t border-line bg-paper px-6 py-14 sm:px-10 lg:border-t-0 lg:border-l lg:py-20">
        <div className="flex items-start gap-5">
          <Qr svg={qr} className="w-28 shrink-0 bg-[#F3EEE6] p-1.5 [&_svg]:h-auto [&_svg]:w-full" />
          <div className="pt-1">
            <p className="font-serif text-[32px] leading-none">WeChat</p>
            <p className="mt-3 text-sm text-stone">ID · {site.wechatId}</p>
            <a className="link-quiet mt-3 inline-block text-sm text-ink" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
        <ul className="mt-10 border-t border-line">
          {cities.map((city) => (
            <li key={city.slug} className="border-b border-line">
              <Link href={`/experiences/${city.slug}/`} className="group flex items-baseline justify-between gap-4 py-4">
                <span className="font-serif text-[28px] leading-none text-ink transition-colors group-hover:text-brass-deep">
                  {city.name}
                </span>
                <span className="text-right text-sm text-stone">{city.menu}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ShortBar({ qr }: { qr: string }) {
  return (
    <div className="bg-abyss px-6 py-8 text-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[16em] font-serif text-[28px] leading-tight">{site.tagline}</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {cities.map((city) => (
            <Link key={city.slug} href={`/experiences/${city.slug}/`} className="link-quiet text-ink">
              {city.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Qr svg={qr} className="w-14 shrink-0 bg-[#F3EEE6] p-1 [&_svg]:h-auto [&_svg]:w-full" />
          <p className="text-sm text-stone">ID · {site.wechatId}</p>
        </div>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1280px] flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-sm text-stone">
        <span>© {year} Canton Butler</span>
        <Link href="/privacy/" className="link-quiet">
          Privacy
        </Link>
        <Link href="/terms/" className="link-quiet">
          Terms
        </Link>
      </div>
    </div>
  );
}
