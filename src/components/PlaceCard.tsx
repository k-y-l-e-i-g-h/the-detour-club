import Image from "next/image";
import Link from "next/link";
import { StampLabel } from "@/components/collage/StampLabel";
import { TapeStrip } from "@/components/collage/TapeStrip";
import { CATEGORY_LABELS, PRICE_LABELS, type Place } from "@/lib/types";

type PlaceCardProps = {
  place: Place;
  rotate?: number;
};

export function PlaceCard({ place, rotate = 0 }: PlaceCardProps) {
  return (
    <Link
      href={`/places/${place.slug}`}
      className="group relative block bg-paper p-2 shadow-[4px_5px_0_rgba(37,43,41,0.12)] transition hover:-translate-y-1 hover:shadow-[6px_8px_0_rgba(37,43,41,0.16)]"
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      <TapeStrip className="-top-2 left-1/3" rotate={-8} tone="sand" />
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={place.imageUrl}
          alt={place.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-2 p-3 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <StampLabel rotate={0} variant="forest" className="!text-[9px]">
            {place.neighborhood}
          </StampLabel>
          <span className="text-[10px] font-bold uppercase tracking-widest text-ink/50">
            {CATEGORY_LABELS[place.category]} · {PRICE_LABELS[place.priceLevel]}
          </span>
        </div>
        <h3 className="font-serif text-2xl leading-tight text-ink">
          {place.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink/70">
          {place.description}
        </p>
      </div>
    </Link>
  );
}
