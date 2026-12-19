"use client";

import { useState } from "react";

const examples = [
  {
    id: "pair",
    name: "圆钮",
    note: "停在绿色按钮上方。鼠标放上去，Cities 向左伸出，名单在它左边打开。",
  },
  {
    id: "handle",
    name: "拉手",
    note: "右缘一个小方块，没有字。鼠标放上去，名单在左边打开。",
  },
  {
    id: "line",
    name: "细线",
    note: "右缘只有一段黄铜细线。鼠标放上去，名单在左边打开。",
  },
  {
    id: "approach",
    name: "靠近出现",
    note: "平时右缘是空的。鼠标靠到最右边，Cities 才从边缘滑出来。",
  },
  {
    id: "header",
    name: "顶栏下沿",
    note: "横排 Cities 挂在顶栏右端的下面，让开右上角的标志。",
  },
  {
    id: "word",
    name: "无底字",
    note: "绿色按钮上方只有一行字，没有圆，也没有方块。",
  },
  {
    id: "count",
    name: "数字",
    note: "触发器是 694 这个数字，不写 Cities。",
  },
  {
    id: "notch",
    name: "半圆",
    note: "右缘伸出一个黄铜半圆，像抽屉拉手。",
  },
  {
    id: "spine",
    name: "书脊",
    note: "画面右缘整条变成一条窄边，Cities 竖排写在这条边上。",
  },
  {
    id: "spines",
    name: "一组书脊",
    note: "每个主题一条书脊，贴在右缘。点一条，名单在书脊左边打开。",
  },
  {
    id: "keys",
    name: "琴键",
    note: "右缘一排键。浅键长、深键短，一键一个主题。点键，名单在左边打开。",
  },
  {
    id: "tree",
    name: "树形风琴",
    note: "主题贴在右缘，叠成一列。点开的那支向左长出条目，其余收着。",
  },
] as const;

const topics = [
  { id: "cities", name: "Cities", items: ["Guangzhou", "Foshan", "Shenzhen", "Macau"] },
  { id: "food", name: "Food", items: ["Eating through Guangzhou", "Morning tea"] },
  { id: "culture", name: "Culture", items: ["Lion dance", "Ceramics studio"] },
  { id: "places", name: "Places", items: ["Shamian", "Historic center"] },
  { id: "routes", name: "Routes", items: ["Ten days", "Foshan, often skipped"] },
  { id: "transit", name: "Transit", items: ["Hong Kong by rail"] },
  { id: "practical", name: "Practical", items: ["Alipay", "eSIM", "Canton Fair"] },
] as const;

export function CityTriggerExamples() {
  const [pinned, setPinned] = useState<string | null>(null);

  return (
    <div className="mt-10 flex flex-col gap-14">
      {examples.map((example, index) => {
        const shown = pinned === example.id;
        return (
          <section key={example.id}>
            <div className="mb-4 flex items-baseline gap-3">
              <p className="font-serif text-[28px] leading-none text-ink">
                {index + 1} {example.name}
              </p>
            </div>
            <p className="mb-4 max-w-[36rem] text-[15px] leading-relaxed text-ink-soft">{example.note}</p>
            <div className="overflow-hidden border border-line bg-ivory">
              <div className="grid min-h-[380px] sm:grid-cols-[11rem_1fr]">
                <div className="hidden border-b border-line px-5 py-6 sm:block sm:border-r sm:border-b-0">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-stone">Flagship</p>
                  <p className="mt-3 font-serif text-[28px] leading-none text-ink">Day butler</p>
                  <p className="mt-3 text-sm text-stone">From $300</p>
                </div>
                <div className="relative min-h-[380px]">
                  <img
                    src="/photos/street.jpg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-ivory/25 to-transparent" />
                  {example.id === "header" ? (
                    <>
                      <div className="absolute inset-x-0 top-0 flex h-14 items-center justify-end border-b border-white/10 bg-ivory/75 px-5 backdrop-blur-sm">
                        <span className="border border-ink bg-ink px-3 py-1.5 text-[11px] tracking-wide text-ivory">Plan My Trip</span>
                      </div>
                      <img src="/brand/mark.png" alt="" className="pointer-events-none absolute top-[4.75rem] right-4 h-16 w-auto" />
                    </>
                  ) : null}
                  {example.id === "spines" || example.id === "keys" || example.id === "tree" ? null : (
                    <span className="absolute right-4 bottom-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#06210f]" aria-hidden="true">
                      <WhatsAppMark />
                    </span>
                  )}
                  {example.id === "spines" ? (
                    <TopicSpines />
                  ) : example.id === "keys" ? (
                    <PianoKeys />
                  ) : example.id === "tree" ? (
                    <TreeAccordion />
                  ) : (
                    <Trigger
                      id={example.id}
                      shown={shown}
                      onClick={() => setPinned((current) => (current === example.id ? null : example.id))}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Trigger({ id, shown, onClick }: { id: (typeof examples)[number]["id"]; shown: boolean; onClick: () => void }) {
  const reveal = shown ? "flex" : "hidden group-hover:flex group-focus-within:flex";

  if (id === "pair") {
    return (
      <div className="group absolute right-4 bottom-20">
        <button
          type="button"
          className="flex items-center rounded-full border border-line bg-paper p-3 text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
          aria-expanded={shown}
          onClick={onClick}
        >
          <GridMark />
          <span className={`overflow-hidden text-sm whitespace-nowrap transition-[max-width,padding] duration-200 ${shown ? "max-w-24 pl-2" : "max-w-0 group-hover:max-w-24 group-hover:pl-2 group-focus-within:max-w-24 group-focus-within:pl-2"}`}>
            Cities
          </span>
        </button>
        <Panel className={`${reveal} absolute right-full bottom-0 mr-3`} />
      </div>
    );
  }

  if (id === "handle") {
    return (
      <div className="group absolute right-0 bottom-20">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center border border-r-0 border-line border-l-brass bg-paper text-brass"
          aria-label="Cities"
          aria-expanded={shown}
          onClick={onClick}
        >
          <Chevron />
        </button>
        <Panel className={`${reveal} absolute right-full bottom-0 mr-3`} />
      </div>
    );
  }

  if (id === "line") {
    return (
      <div className="group absolute top-1/2 right-0 -translate-y-1/2">
        <button type="button" className="flex h-16 w-4 items-center justify-end" aria-label="Cities" aria-expanded={shown} onClick={onClick}>
          <span className="h-16 w-1 bg-brass shadow-[0_0_0_1px_rgba(7,11,12,0.7)]" />
        </button>
        <Panel className={`${reveal} absolute top-1/2 right-full mr-3 -translate-y-1/2`} />
      </div>
    );
  }

  if (id === "approach") {
    return (
      <div className="group absolute inset-y-8 right-0 w-8">
        <button type="button" className="absolute inset-0" aria-label="Cities" aria-expanded={shown} onClick={onClick} />
        <span
          className={`pointer-events-none absolute top-1/2 right-0 z-10 -translate-y-1/2 rounded-l-full border border-r-0 border-line bg-paper px-3 py-2 text-sm text-ink transition-transform duration-200 ${shown ? "translate-x-0" : "translate-x-[110%] group-hover:translate-x-0 group-focus-within:translate-x-0"}`}
        >
          Cities
        </span>
        <Panel className={`${reveal} absolute top-1/2 right-full mr-3 -translate-y-1/2`} />
      </div>
    );
  }

  if (id === "word") {
    return (
      <div className="group absolute right-20 bottom-28">
        <button
          type="button"
          className="text-[13px] tracking-[0.16em] text-ink uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_10px_rgba(0,0,0,0.85)]"
          aria-expanded={shown}
          onClick={onClick}
        >
          Cities
        </button>
        <Panel className={`${reveal} absolute right-0 bottom-full mb-3`} />
      </div>
    );
  }

  if (id === "count") {
    return (
      <div className="group absolute right-16 bottom-24">
        <button
          type="button"
          className="font-serif text-[32px] leading-none text-brass [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_10px_rgba(0,0,0,0.85)]"
          aria-label="694 cities"
          aria-expanded={shown}
          onClick={onClick}
        >
          694
        </button>
        <Panel className={`${reveal} absolute right-0 bottom-full mb-3`} />
      </div>
    );
  }

  if (id === "notch") {
    return (
      <div className="group absolute top-1/2 right-0 -translate-y-1/2">
        <button
          type="button"
          className="h-14 w-7 rounded-l-full bg-brass shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
          aria-label="Cities"
          aria-expanded={shown}
          onClick={onClick}
        />
        <Panel className={`${reveal} absolute top-1/2 right-full mr-3 -translate-y-1/2`} />
      </div>
    );
  }

  if (id === "spine") {
    return (
      <div className="group absolute inset-y-0 right-0">
        <button
          type="button"
          className="flex h-full w-9 items-center justify-center border-l border-line bg-paper/92 text-[12px] tracking-[0.2em] text-ink uppercase"
          style={{ writingMode: "vertical-rl" }}
          aria-expanded={shown}
          onClick={onClick}
        >
          Cities
        </button>
        <Panel className={`${reveal} absolute top-1/2 right-full mr-3 -translate-y-1/2`} />
      </div>
    );
  }

  return (
    <div className="group absolute top-14 right-24">
      <button
        type="button"
        className="border border-t-0 border-line bg-paper px-3 py-1.5 text-[12px] uppercase tracking-[0.16em] text-ink"
        aria-expanded={shown}
        onClick={onClick}
      >
        Cities
      </button>
      <Panel className={`${reveal} absolute top-full right-0 mt-2`} />
    </div>
  );
}

function Panel({ className }: { className: string }) {
  return (
    <div className={`${className} w-60 flex-col border border-line bg-paper p-4 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.35)]`}>
      <p className="text-[11px] uppercase tracking-[0.16em] text-stone">Cities</p>
      <p className="mt-2 text-[13px] leading-snug text-ink-soft">694 cities. A host works in Guangzhou, Foshan, Shenzhen, and Macau.</p>
    </div>
  );
}

function TopicSpines() {
  const [open, setOpen] = useState<string>("food");
  const topic = topics.find((item) => item.id === open) ?? topics[0];

  return (
    <div className="absolute inset-y-0 right-0 flex">
      <div className="flex w-44 flex-col justify-center border border-r-0 border-line bg-paper px-3 py-3 text-ink">
        <p className="text-[11px] uppercase tracking-[0.16em] text-brass">{topic.name}</p>
        <ul className="mt-2">
          {topic.items.map((item) => (
            <li key={item} className="py-1 text-[13px] leading-snug">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex">
        {topics.map((item) => {
          const active = item.id === open;
          return (
            <button
              key={item.id}
              type="button"
              aria-expanded={active}
              className={`flex h-full w-8 items-center justify-center border-l border-line text-[11px] tracking-[0.12em] uppercase ${active ? "bg-paper text-brass" : "bg-ivory/88 text-ink"}`}
              style={{ writingMode: "vertical-rl" }}
              onClick={() => setOpen(item.id)}
            >
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PianoKeys() {
  const [open, setOpen] = useState<string>("food");
  const topic = topics.find((item) => item.id === open) ?? topics[0];

  return (
    <div className="absolute inset-y-0 right-0 flex items-stretch">
      <div className="flex w-44 flex-col justify-center border border-r-0 border-line bg-paper px-3 py-3 text-ink">
        <p className="text-[11px] uppercase tracking-[0.16em] text-brass">{topic.name}</p>
        <ul className="mt-2">
          {topic.items.map((item) => (
            <li key={item} className="py-1 text-[13px] leading-snug">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex w-36 flex-col justify-center gap-1 py-3 pl-3">
        {topics.map((item, index) => {
          const black = index % 2 === 1;
          const active = item.id === open;
          return (
            <button
              key={item.id}
              type="button"
              aria-expanded={active}
              className={`flex h-9 items-center justify-end border border-line pr-3 text-[12px] tracking-wide ${black ? "w-[4.5rem] self-end bg-abyss text-brass" : "w-full bg-ink text-ivory"} ${active ? "border-brass" : ""}`}
              onClick={() => setOpen(item.id)}
            >
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TreeAccordion() {
  const [open, setOpen] = useState<string>("food");

  return (
    <div className="absolute inset-y-1 right-0 flex w-[min(18rem,78%)] flex-col justify-center gap-0.5">
      {topics.map((item) => {
        const active = item.id === open;
        return (
          <div key={item.id} className="flex items-center justify-end">
            {active ? (
              <ul className="mr-2 border border-line bg-paper px-3 py-1">
                {item.items.map((child) => (
                  <li key={child} className="py-0.5 text-[13px] text-ink">
                    {child}
                  </li>
                ))}
              </ul>
            ) : null}
            <button
              type="button"
              aria-expanded={active}
              className={`border border-line px-2.5 py-1 text-[11px] tracking-[0.12em] uppercase ${active ? "bg-brass text-abyss" : "bg-paper/95 text-ink"}`}
              onClick={() => setOpen(item.id)}
            >
              {item.name}
            </button>
          </div>
        );
      })}
    </div>
  );
}

function GridMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <rect x="3" y="3" width="6" height="6" fill="currentColor" />
      <rect x="13" y="3" width="6" height="6" fill="#d4b483" />
      <rect x="3" y="13" width="6" height="6" fill="currentColor" />
      <rect x="13" y="13" width="6" height="6" fill="currentColor" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M10 3 L5 8 L10 13" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function WhatsAppMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.05c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38.86-.38h.62c.2 0 .46-.04.72.55.28.64.94 2.2 1.02 2.36.08.16.14.35.03.56-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.32.33-.14.64.19.31.83 1.37 1.78 2.22 1.23 1.09 2.26 1.43 2.58 1.59.32.16.5.13.69-.08.19-.21.8-.93 1.01-1.25.21-.32.43-.26.72-.16.29.1 1.84.87 2.16 1.03.32.16.53.24.61.37.08.13.08.76-.16 1.44z"
      />
    </svg>
  );
}
