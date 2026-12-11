import Image from "next/image";
import Link from "next/link";
import { RouteBadge } from "@/components/arcade/RouteBadge";
import { StreetSign } from "@/components/arcade/StreetSign";
import { CATEGORY_ROUTE } from "@/lib/theme";
import { PRICE_LABELS, type Place } from "@/lib/types";

type PlaceCardProps = {
  place: Place;
  rotate?: number;
};

export function PlaceCard({ place, rotate = 0 }: PlaceCardProps) {
  const route = CATEGORY_ROUTE[place.category];

  return (
    <Link
      href={`/places/${place.slug}`}
      className="group relative block border-4 border-asphalt bg-white shadow-[5px_5px_0_#172923] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#087443]"
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={place.imageUrl}
          alt={place.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
          <StreetSign tone="green">{place.neighborhood}</StreetSign>
        </div>
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-asphalt/90 px-2 py-1">
          <RouteBadge letter={route.letter} size="sm" className={route.color} />
          <span className="font-mono text-[10px] font-bold text-white">
            {PRICE_LABELS[place.priceLevel]}
          </span>
        </div>
      </div>
      <div className="space-y-2 border-t-4 border-asphalt p-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
          {route.label}
        </p>
        <h3 className="font-display text-xl leading-tight text-asphalt">
          {place.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-asphalt/70">
          {place.description}
        </p>
        <div className="flex flex-wrap gap-1 pt-1">
          {place.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="border border-asphalt/20 bg-concrete px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-asphalt/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
