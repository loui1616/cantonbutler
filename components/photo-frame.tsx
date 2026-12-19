import type { Photo } from "@/data/photos";

export function PhotoFrame({
  label,
  photo,
  ratio = "aspect-[4/5]",
  className = "",
  overlay = false,
}: {
  label: string;
  photo?: Photo;
  ratio?: string;
  className?: string;
  overlay?: boolean;
}) {
  return (
    <figure className={`group relative overflow-hidden bg-abyss ${ratio} ${className}`}>
      {photo ? (
        <img src={photo.src} alt={photo.alt} className="photo-zoom absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#243033,#0c1214_55%,#070b0c)]" />
      )}
      {overlay ? <div className="scrim-card absolute inset-0" /> : <div className="absolute inset-0 bg-gradient-to-t from-abyss/50 to-transparent" />}
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-[11px] text-ink/80">
        <span className="uppercase tracking-[0.16em]">{label}</span>
        {photo ? <span className="max-w-[18em] text-right text-[10px] leading-snug text-ink/55">{photo.credit}</span> : null}
      </figcaption>
    </figure>
  );
}
