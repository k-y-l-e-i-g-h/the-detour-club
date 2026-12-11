import Image from "next/image";
import Link from "next/link";
import { StreetSign } from "@/components/arcade/StreetSign";
import type { Collection } from "@/lib/types";

type CollectionSectionProps = {
  collections: Collection[];
};

export function CollectionSection({ collections }: CollectionSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <StreetSign tone="blue">FEATURED ROUTES</StreetSign>
          <h2 className="mt-3 font-display text-3xl leading-none text-asphalt md:text-4xl">
            START SOMEWHERE
            <br />
            INTERESTING
          </h2>
          <p className="mt-3 max-w-xl text-asphalt/70">
            Editorial shortcuts for when you know the vibe but not the address.
          </p>
        </div>
        <Link
          href="/explore"
          className="font-mono text-xs font-bold uppercase tracking-widest text-subway underline underline-offset-4"
        >
          Browse all →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <Link
            key={collection.id}
            href={`/explore?collection=${collection.slug}`}
            className="group relative block overflow-hidden border-4 border-asphalt bg-asphalt text-white shadow-[5px_5px_0_#1769AA] transition hover:-translate-y-1"
          >
            <div className="relative aspect-[5/4]">
              <Image
                src={collection.imageUrl}
                alt=""
                fill
                className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/50 to-transparent" />
              <div className="absolute left-3 top-3">
                <span className="bg-taxi px-2 py-0.5 font-pixel text-[8px] text-asphalt">
                  ROUTE {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-xl leading-tight">
                  {collection.title}
                </h3>
                <p className="mt-1 text-sm text-white/75">
                  {collection.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
