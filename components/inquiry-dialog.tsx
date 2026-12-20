"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import { chinaCities } from "@/data/china-cities";
import { site, whatsappUrl } from "@/data/site";

const empty = {
  name: "",
  email: "",
  whatsapp: "",
  city: "",
  dates: "",
  people: "",
  note: "",
};

type CityChoice = { label: string; name: string; zh: string };

const cityChoices: CityChoice[] = (() => {
  const counts = new Map<string, number>();
  for (const city of chinaCities) counts.set(city.name, (counts.get(city.name) ?? 0) + 1);
  return chinaCities
    .map((city) => {
      const shared = (counts.get(city.name) ?? 0) > 1;
      const region = city.region === "municipal" ? "Municipality" : city.region === "autonomous" ? "SAR" : city.region;
      return { label: shared ? `${city.name}, ${region}` : city.name, name: city.name, zh: city.zh };
    })
    .sort((a, b) => a.label.localeCompare(b.label, "en"));
})();

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s'’.-]/g, "");
}

function exactCity(query: string) {
  const q = query.trim().toLowerCase();
  const byLabel = cityChoices.find((city) => city.label.toLowerCase() === q);
  if (byLabel) return byLabel;
  const byName = cityChoices.filter((city) => city.name.toLowerCase() === q);
  return byName.length === 1 ? byName[0] : undefined;
}

export function InquiryDialog() {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const listOpen = useRef(false);
  const closeList = useRef<() => void>(() => {});
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState(empty);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setReady(false);
      setError("");
      setOpen(true);
    };
    window.addEventListener("cantonbutler:inquiry", onOpen);
    return () => window.removeEventListener("cantonbutler:inquiry", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => {
      panel.current?.querySelector<HTMLElement>("input")?.focus();
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (listOpen.current) {
        event.preventDefault();
        event.stopPropagation();
        closeList.current();
        return;
      }
      event.preventDefault();
      setOpen(false);
    };
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>("a, button, input, select, textarea")].filter(
        (item) => !item.hasAttribute("disabled"),
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("keydown", onTab);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("keydown", onTab);
      document.body.style.overflow = previous;
      opener.current?.focus();
    };
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);

  const noteBody = () => {
    const people = Number(fields.people);
    if (!fields.name.trim() || !fields.email.trim() || !fields.city || !fields.dates.trim() || !fields.people.trim()) {
      setError("Add your name, email, city, dates, and how many people.");
      return "";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      setError("Use an email address we can reply to.");
      return "";
    }
    if (!exactCity(fields.city)) {
      setError("Choose a city from the list.");
      return "";
    }
    if (!Number.isInteger(people) || people < 1 || people > 30) {
      setError("Add how many people are traveling, from 1 to 30.");
      return "";
    }
    return [
      site.whatsappPrefill,
      "",
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      `WhatsApp: ${fields.whatsapp.trim() || "—"}`,
      `City: ${fields.city}`,
      `Dates: ${fields.dates.trim()}`,
      `People: ${people}`,
      `Note: ${fields.note.trim() || "—"}`,
    ].join("\n");
  };

  const send = (channel: "whatsapp" | "email") => {
    const body = noteBody();
    if (!body) return;
    if (channel === "whatsapp") {
      const href = whatsappUrl(body);
      if (href) window.open(href, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Trip inquiry · ${fields.city}`)}&body=${encodeURIComponent(body)}`;
    }
    setError("");
    setReady(true);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send(whatsappUrl() ? "whatsapp" : "email");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-[max(0.75rem,var(--safe-left))] pb-[max(0.75rem,var(--float-bottom))] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[min(100%,42rem,calc(100dvh-var(--header-offset)-var(--float-bottom)))] w-full max-w-xl overflow-y-auto border border-line bg-paper p-6 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.45)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] uppercase tracking-[0.16em] text-brass">Plan my trip</p>
            <h2 id={titleId} className="mt-2 font-serif text-[32px] leading-none">
              Tell us the trip
            </h2>
          </div>
          <button type="button" className="grid h-10 w-10 place-items-center border border-line text-ink" aria-label="Close" onClick={close}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          This opens WhatsApp {site.whatsappDisplay} or an email to {site.email}. The site does not store the note.
        </p>
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
          <Field label="Name" value={fields.name} onChange={(name) => setFields({ ...fields, name })} autoComplete="name" />
          <Field label="Email" value={fields.email} onChange={(email) => setFields({ ...fields, email })} type="email" autoComplete="email" />
          <Field label="People" value={fields.people} onChange={(people) => setFields({ ...fields, people })} inputMode="numeric" placeholder="2" />
          <Field label="Dates" value={fields.dates} onChange={(dates) => setFields({ ...fields, dates })} placeholder="12–18 March" />
          <div className="grid grid-cols-2 gap-4 sm:col-span-2">
            <CityField
              value={fields.city}
              listOpen={listOpen}
              closeList={closeList}
              onChange={(city) => setFields({ ...fields, city })}
            />
            <Field
              label="WhatsApp"
              value={fields.whatsapp}
              onChange={(whatsapp) => setFields({ ...fields, whatsapp })}
              autoComplete="tel"
              optional
            />
          </div>
          <label className="block text-sm text-stone sm:col-span-2">
            Note
            <textarea
              value={fields.note}
              onChange={(event) => setFields({ ...fields, note: event.target.value })}
              rows={4}
              className="mt-2 w-full resize-y border border-line bg-ivory px-3 py-3 text-base text-ink outline-none focus:border-brass"
            />
          </label>
          {error ? <p className="text-sm text-brass sm:col-span-2">{error}</p> : null}
          {ready ? (
            <p className="text-sm leading-relaxed text-ink-soft sm:col-span-2">
              If WhatsApp or your email app did not open, write to {site.whatsappDisplay} or {site.email}.
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button type="submit" className="btn-brass">
              Open WhatsApp
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center border border-line px-[18px] text-[12px] font-medium uppercase tracking-[0.14em] text-ink"
              onClick={() => send("email")}
            >
              Open email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CityField({
  value,
  onChange,
  listOpen,
  closeList,
}: {
  value: string;
  onChange: (city: string) => void;
  listOpen: MutableRefObject<boolean>;
  closeList: MutableRefObject<() => void>;
}) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const [browsing, setBrowsing] = useState(false);
  const [active, setActive] = useState(0);
  const [box, setBox] = useState({ top: 0, left: 0, width: 0, maxHeight: 240 });

  const filtered = useMemo(() => {
    const q = normalize(query);
    if (!q || browsing) return cityChoices;
    const prefix = cityChoices.filter((city) => normalize(city.name).startsWith(q) || normalize(city.label).startsWith(q));
    if (prefix.length) return prefix;
    return cityChoices.filter((city) => normalize(`${city.name} ${city.label} ${city.zh}`).includes(q));
  }, [query, browsing]);

  const show = (next: boolean) => {
    listOpen.current = next;
    setOpen(next);
  };

  closeList.current = () => show(false);

  useEffect(() => {
    if (!open) return;
    const place = () => {
      const input = inputRef.current;
      if (!input) return;
      const rect = input.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 12;
      const above = rect.top - 12;
      const maxHeight = Math.max(140, Math.min(280, Math.max(below, above)));
      const openAbove = below < 180 && above > below;
      setBox({
        top: openAbove ? Math.max(8, rect.top - maxHeight - 4) : rect.bottom + 4,
        left: rect.left,
        width: rect.width,
        maxHeight,
      });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const list = document.getElementById(listId);
    const item = document.getElementById(`${listId}-${active}`);
    if (!list || !item) return;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [open, active, listId, filtered]);

  const choose = (city: CityChoice) => {
    setQuery(city.label);
    onChange(city.label);
    setActive(0);
    show(false);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        show(true);
        return;
      }
      setActive((index) => Math.min(index + 1, Math.max(filtered.length - 1, 0)));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        show(true);
        return;
      }
      setActive((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Home" && open) {
      event.preventDefault();
      setActive(0);
      return;
    }
    if (event.key === "End" && open) {
      event.preventDefault();
      setActive(Math.max(filtered.length - 1, 0));
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      const city = filtered[active];
      if (city) choose(city);
      return;
    }
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      show(false);
    }
  };

  return (
    <label className="relative block text-sm text-stone">
      City
      <input
        ref={inputRef}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && filtered[active] ? `${listId}-${active}` : undefined}
        value={query}
        autoComplete="off"
        spellCheck={false}
        placeholder="Type a city"
        onChange={(event) => {
          const next = event.target.value;
          setBrowsing(false);
          setQuery(next);
          setActive(0);
          onChange(exactCity(next)?.label ?? "");
          show(true);
        }}
        onFocus={(event) => {
          event.currentTarget.select();
          const index = cityChoices.findIndex((city) => city.label === query);
          setActive(index >= 0 ? index : 0);
          setBrowsing(true);
          show(true);
        }}
        onClick={() => {
          const index = cityChoices.findIndex((city) => city.label === query);
          setActive(index >= 0 ? index : 0);
          setBrowsing(true);
          show(true);
        }}
        onBlur={() => {
          const match = exactCity(query);
          if (match) choose(match);
          else {
            onChange("");
            show(false);
          }
        }}
        onKeyDown={onKeyDown}
        className="mt-2 w-full border border-line bg-ivory px-3 py-3 text-base text-ink outline-none placeholder:text-stone focus:border-brass"
      />
      {open
        ? createPortal(
            <ul
              id={listId}
              role="listbox"
              style={{ top: box.top, left: box.left, width: box.width, maxHeight: box.maxHeight }}
              className="fixed z-[60] overflow-y-auto overscroll-contain border border-line bg-ivory py-1 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.45)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {filtered.length ? (
                filtered.map((city, index) => (
                  <li
                    key={city.label}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={index === active}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      choose(city);
                    }}
                    onMouseEnter={() => setActive(index)}
                    className={`cursor-pointer px-3 py-2 text-[15px] ${index === active ? "bg-paper text-brass" : ""}`}
                  >
                    {city.label}
                  </li>
                ))
              ) : (
                <li className="px-3 py-2 text-stone">No matching city</li>
              )}
            </ul>,
            document.body,
          )
        : null}
    </label>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
  inputMode,
  optional = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: "numeric" | "text" | "email" | "tel";
  optional?: boolean;
}) {
  return (
    <label className="block text-sm text-stone">
      {label}
      {optional ? <span className="text-stone"> · optional</span> : null}
      <input
        type={type}
        value={value}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border border-line bg-ivory px-3 py-3 text-base text-ink outline-none placeholder:text-stone focus:border-brass"
      />
    </label>
  );
}
