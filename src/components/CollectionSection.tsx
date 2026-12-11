import Image from "next/image";
import Link from "next/link";
import { StampLabel } from "@/components/collage/StampLabel";
import type { Collection } from "@/lib/types";

type CollectionSectionProps = {
  collections: Collection[];
};

export function CollectionSection({ collections }: CollectionSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <StampLabel variant="mustard" rotate={-2}>
            Featured collections
          </StampLabel>
          <h2 className="mt-3 font-serif text-3xl text-ink md:text-4xl">
            Start somewhere interesting
          </h2>
          <p className="mt-2 max-w-lg text-ink/65">
            Editorial shortcuts for when you know the vibe but not the address.
          </p>
        </div>
        <Link href="/explore" className="text-sm font-semibold text-forest underline underline-offset-4">
          Browse all places
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <Link
            key={collection.id}
            href={`/explore?collection=${collection.slug}`}
            className="group relative block overflow-hidden bg-ink text-paper shadow-[5px_6px_0_rgba(37,43,41,0.2)] transition hover:-translate-y-1"
            style={{
              transform: `rotate(${collection.rotate ?? (index % 2 === 0 ? -1 : 1)}deg)`,
            }}
          >
            <div className="relative aspect-[5/4]">
              <Image
                src={collection.imageUrl}
                alt=""
                fill
                className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-serif text-2xl leading-tight">
                  {collection.title}
                </h3>
                <p className="mt-1 text-sm text-paper/75">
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
