import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RouteBadge } from "@/components/arcade/RouteBadge";
import { StreetSign } from "@/components/arcade/StreetSign";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { places } from "@/data";
import { getPlaceBySlug } from "@/lib/filters";
import { CATEGORY_ROUTE } from "@/lib/theme";
import { PRICE_LABELS } from "@/lib/types";

type PlacePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export default async function PlacePage({ params }: PlacePageProps) {
  const { slug } = await params;
  const place = getPlaceBySlug(places, slug);
  if (!place) notFound();
  const route = CATEGORY_ROUTE[place.category];

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <Link
        href="/explore"
        className="font-mono text-xs font-bold uppercase tracking-widest text-sign underline underline-offset-4"
      >
        ← Back to explore
      </Link>

      <div className="relative mt-5 aspect-[16/10] overflow-hidden border-4 border-asphalt bg-sand shadow-[8px_8px_0_#172923]">
        <Image
          src={place.imageUrl}
          alt={place.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 960px"
          priority
        />
        <div className="absolute left-3 top-3">
          <StreetSign tone="green">{place.neighborhood}</StreetSign>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <RouteBadge letter={route.letter} className={route.color} />
            <span className="font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
              {place.borough} · {route.label} · {PRICE_LABELS[place.priceLevel]}
            </span>
          </div>
          <h1 className="mt-3 font-display text-4xl leading-none md:text-5xl">
            {place.name}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <SaveButton id={place.id} type="place" />
          <ShareButton title={place.name} text={place.description} />
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-5">
          <p className="text-lg leading-relaxed text-asphalt/80">
            {place.description}
          </p>
          <div className="border-4 border-asphalt bg-taxi px-4 py-3 shadow-[4px_4px_0_#172923]">
            <p className="font-pixel text-[8px] text-asphalt/70">WHY WE LOVE IT</p>
            <p className="mt-1 text-asphalt">{place.whyWeLoveIt}</p>
          </div>
          <div>
            <p className="label-caps mb-2">Best for</p>
            <div className="flex flex-wrap gap-2">
              {place.bestFor.map((item) => (
                <span key={item} className="stamp-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="label-caps mb-2">Tags</p>
            <div className="flex flex-wrap gap-2">
              {place.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-asphalt/20 bg-concrete px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-asphalt/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit border-4 border-asphalt bg-sign p-5 text-white shadow-[5px_5px_0_#172923]">
          <p className="font-pixel text-[8px] text-taxi">STOP INFO</p>
          <p className="mt-3 text-sm">{place.address}</p>
          <p className="mt-2 font-mono text-[10px] text-white/60">
            Hours change — check the business for current info.
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <a
              href={place.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-center"
            >
              DIRECTIONS →
            </a>
            {place.website ? (
              <a
                href={place.website}
                target="_blank"
                rel="noreferrer"
                className="border-2 border-white px-3 py-2 text-center font-display text-xs tracking-wide text-white"
              >
                WEBSITE
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </article>
  );
}
