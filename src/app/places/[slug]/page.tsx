import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StampLabel } from "@/components/collage/StampLabel";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { places } from "@/data";
import { getPlaceBySlug } from "@/lib/filters";
import { CATEGORY_LABELS, PRICE_LABELS } from "@/lib/types";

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

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <Link
        href="/explore"
        className="text-sm font-semibold text-forest underline underline-offset-4"
      >
        ← Back to explore
      </Link>

      <div className="relative mt-5 aspect-[16/10] overflow-hidden bg-sand shadow-[8px_10px_0_rgba(37,43,41,0.12)]">
        <Image
          src={place.imageUrl}
          alt={place.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 960px"
          priority
        />
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StampLabel variant="forest">{place.neighborhood}</StampLabel>
            <span className="label-caps !inline">
              {place.borough} · {CATEGORY_LABELS[place.category]} ·{" "}
              {PRICE_LABELS[place.priceLevel]}
            </span>
          </div>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">{place.name}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <SaveButton id={place.id} type="place" />
          <ShareButton title={place.name} text={place.description} />
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-5">
          <p className="text-lg leading-relaxed text-ink/80">
            {place.description}
          </p>
          <div className="border-l-4 border-coral bg-sand/40 px-4 py-3">
            <p className="label-caps text-coral">Why we love it</p>
            <p className="mt-1 text-ink/80">{place.whyWeLoveIt}</p>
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
                  className="bg-sand px-2 py-1 text-xs font-semibold uppercase tracking-wide text-ink/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit border-2 border-ink/15 bg-paper p-5">
          <p className="label-caps">Details</p>
          <p className="mt-3 text-sm text-ink/80">{place.address}</p>
          <p className="mt-2 text-xs text-ink/50">
            Hours change — check the business for current info.
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <a
              href={place.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-center"
            >
              Directions
            </a>
            {place.website ? (
              <a
                href={place.website}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-center"
              >
                Website
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </article>
  );
}
