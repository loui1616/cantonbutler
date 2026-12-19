export function FaqList({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="border-b border-line py-5">
          <summary className="cursor-pointer text-[18px] font-medium text-ink">{item.question}</summary>
          <p className="mt-3 max-w-[68ch] text-[18px] leading-[1.65] text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
