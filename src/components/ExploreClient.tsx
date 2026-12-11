"use client";

import { useMemo, useState } from "react";
import { PlaceCard } from "@/components/PlaceCard";
import { StampLabel } from "@/components/collage/StampLabel";
import { collections, places } from "@/data";
import {
  CATEGORY_LABELS,
  type Place,
  type PlaceCategory,
} from "@/lib/types";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as PlaceCategory[];

type ExploreClientProps = {
  initialCategory?: string;
  initialCollection?: string;
};

export function ExploreClient({
  initialCategory,
  initialCollection,
}: ExploreClientProps) {
  const [category, setCategory] = useState<string>(initialCategory || "all");
  const [collectionSlug, setCollectionSlug] = useState(initialCollection || "");

  const activeCollection = useMemo(
    () => collections.find((c) => c.slug === collectionSlug),
    [collectionSlug],
  );

  const filtered: Place[] = useMemo(() => {
    let list = places;
    if (activeCollection) {
      const ids = new Set(activeCollection.placeIds);
      list = list.filter((p) => ids.has(p.id));
    }
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    return list;
  }, [activeCollection, category]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          className={`stamp-chip ${category === "all" && !collectionSlug ? "!border-forest !bg-sand" : ""}`}
          onClick={() => {
            setCategory("all");
            setCollectionSlug("");
          }}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`stamp-chip ${category === cat ? "!border-forest !bg-sand" : ""}`}
            onClick={() => {
              setCategory(cat);
              setCollectionSlug("");
            }}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {activeCollection ? (
        <div className="mb-6 border-l-4 border-coral bg-sand/40 px-4 py-3">
          <StampLabel variant="coral">Collection</StampLabel>
          <h2 className="mt-2 font-serif text-2xl">{activeCollection.title}</h2>
          <p className="text-sm text-ink/70">{activeCollection.description}</p>
          <button
            type="button"
            className="mt-2 text-sm font-semibold text-forest underline"
            onClick={() => setCollectionSlug("")}
          >
            Clear collection
          </button>
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((place, i) => (
            <PlaceCard
              key={place.id}
              place={place}
              rotate={((i % 3) - 1) * 0.9}
            />
          ))}
        </div>
      ) : (
        <div className="border-2 border-dashed border-ink/20 px-5 py-12 text-center">
          <p className="font-serif text-2xl">No places in this view yet.</p>
          <p className="mt-2 text-sm text-ink/60">
            Try another category — or clear the collection filter.
          </p>
        </div>
      )}
    </div>
  );
}
