import Link from "next/link";
import { sampleDay, site, usd } from "@/data/site";

export function SampleDay({ linked = false }: { linked?: boolean }) {
  return (
    <div className="grid gap-8 border-y border-line py-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-5">
        <p className="text-sm text-stone">{sampleDay.title}</p>
        <p className="mt-3 font-serif text-[56px] leading-none tracking-[-0.03em] text-ink">
          {usd(site.prices.dayButler.from)}
        </p>
        <p className="mt-3 text-sm text-stone">Starting day rate</p>
      </div>
      <div className="lg:col-span-7">
        <ul className="space-y-3 text-[18px] leading-snug">
          {sampleDay.lines.map((line) => (
            <li key={line} className="border-t border-line pt-3">
              {line}
            </li>
          ))}
        </ul>
        {linked ? (
          <Link href="/pricing/" className="link-quiet mt-6 inline-block text-sm text-ink">
            See the full price list
          </Link>
        ) : null}
      </div>
    </div>
  );
}
