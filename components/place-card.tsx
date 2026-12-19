import Link from "next/link";
import type { Photo } from "@/data/photos";

export function PlaceCard({
  href,
  photo,
  kicker,
  title,
  note,
  className = "",
}: {
  href: string;
  photo: Photo;
  kicker: string;
  title: string;
  note?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`group relative flex min-h-[68vh] flex-col justify-end overflow-hidden bg-abyss ${className}`}>
      <img
        src={photo.src}
        alt=""
        className="photo-zoom absolute inset-0 h-full w-full object-cover"
      />
      <div className="scrim-card absolute inset-0" />
      <div className="relative p-6 lg:p-10">
        <p className="text-[12px] uppercase tracking-[0.22em] text-brass">{kicker}</p>
        <h3 className="mt-3 max-w-[12em] text-[clamp(36px,4vw,64px)] leading-[0.98]">{title}</h3>
        {note ? <p className="mt-4 max-w-[28em] text-[17px] leading-snug text-ink/85">{note}</p> : null}
        <p className="mt-5 text-[10px] text-ink/50">{photo.place} · {photo.credit}</p>
      </div>
    </Link>
  );
}
