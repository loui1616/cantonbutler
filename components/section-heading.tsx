export function SectionHeading({ title, lede }: { title: string; lede?: string }) {
  return (
    <div className="max-w-[40rem]">
      <h2 className="text-[28px] leading-[1.2] lg:text-[32px]">{title}</h2>
      {lede ? <p className="mt-4 text-[18px] leading-[1.65] text-ink-soft">{lede}</p> : null}
    </div>
  );
}
