"use client";

import { useMemo, useState } from "react";
import { RouteBadge } from "@/components/arcade/RouteBadge";
import { StreetSign } from "@/components/arcade/StreetSign";
import { PlaceCard } from "@/components/PlaceCard";
import { collections, places } from "@/data";
import { CATEGORY_ROUTE } from "@/lib/theme";
import { type Place, type PlaceCategory } from "@/lib/types";

const CATEGORIES = Object.keys(CATEGORY_ROUTE) as PlaceCategory[];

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
          className={`flex items-center gap-2 border-2 border-asphalt px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase shadow-[2px_2px_0_#172923] ${
            category === "all" && !collectionSlug
              ? "bg-sign text-white"
              : "bg-white"
          }`}
          onClick={() => {
            setCategory("all");
            setCollectionSlug("");
          }}
        >
          ALL LINES
        </button>
        {CATEGORIES.map((cat) => {
          const route = CATEGORY_ROUTE[cat];
          const on = category === cat;
          return (
            <button
              key={cat}
              type="button"
              className={`flex items-center gap-2 border-2 border-asphalt px-2 py-1.5 shadow-[2px_2px_0_#172923] ${
                on ? "bg-taxi" : "bg-white"
              }`}
              onClick={() => {
                setCategory(cat);
                setCollectionSlug("");
              }}
            >
              <RouteBadge letter={route.letter} size="sm" className={route.color} />
              <span className="font-mono text-[10px] font-bold uppercase">
                {route.short}
              </span>
            </button>
          );
        })}
      </div>

      {activeCollection ? (
        <div className="mb-6 border-4 border-asphalt bg-subway px-4 py-3 text-white shadow-[4px_4px_0_#172923]">
          <StreetSign tone="yellow">COLLECTION</StreetSign>
          <h2 className="mt-2 font-display text-2xl">{activeCollection.title}</h2>
          <p className="text-sm text-white/80">{activeCollection.description}</p>
          <button
            type="button"
            className="mt-2 font-mono text-xs font-bold uppercase text-taxi underline"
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
              rotate={((i % 3) - 1) * 0.5}
            />
          ))}
        </div>
      ) : (
        <div className="border-4 border-dashed border-asphalt bg-concrete px-5 py-12 text-center">
          <p className="font-pixel text-[10px] text-traffic">NO MATCHES</p>
          <p className="mt-3 font-display text-2xl">Wrong turn.</p>
          <p className="mt-2 text-sm text-asphalt/60">
            Try another line — or clear the collection filter.
          </p>
        </div>
      )}
    </div>
  );
}
