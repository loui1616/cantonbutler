import Link from "next/link";

export function PageHeader({
  eyebrow,
  eyebrowHref,
  title,
  lede,
  rule = false,
}: {
  eyebrow: string;
  eyebrowHref?: string;
  title: string;
  lede: string;
  rule?: boolean;
}) {
  const eyebrowClass = "text-[12px] uppercase tracking-[0.22em] text-stone";
  return (
    <header className="mx-auto max-w-[1120px] px-6 pb-12 pt-14 lg:pt-20">
      {eyebrowHref ? (
        <Link href={eyebrowHref} className={`link-quiet ${eyebrowClass}`}>
          {eyebrow}
        </Link>
      ) : (
        <p className={eyebrowClass}>{eyebrow}</p>
      )}
      <h1 className="mt-5 max-w-[14em] text-[clamp(42px,5.4vw,76px)] leading-[0.98]">{title}</h1>
      <p
        className={`mt-6 max-w-[68ch] text-[18px] leading-[1.65] text-ink-soft ${rule ? "border-l-2 border-brass pl-5" : ""}`}
      >
        {lede}
      </p>
    </header>
  );
}
