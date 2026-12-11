"use client";

import { useMemo, useState } from "react";
import { StreetSign } from "@/components/arcade/StreetSign";
import { FilterPanel } from "@/components/FilterPanel";
import { PlaceCard } from "@/components/PlaceCard";
import { places } from "@/data";
import { getNeighborhoods } from "@/lib/filters";
import { recommendPlaces, shuffle } from "@/lib/recommendations";
import type { Place, PlanFilters } from "@/lib/types";

export function PlanFinder() {
  const neighborhoods = useMemo(() => getNeighborhoods(places), []);
  const [filters, setFilters] = useState<PlanFilters>({
    budget: "flexible",
  });
  const [results, setResults] = useState<Place[] | null>(null);
  const [searched, setSearched] = useState(false);

  function runSearch(count = 4) {
    const found = recommendPlaces(places, filters, count);
    setResults(found);
    setSearched(true);
  }

  function lucky() {
    const found = recommendPlaces(places, filters, 1);
    if (found.length === 0) {
      setResults(shuffle(places).slice(0, 1));
    } else {
      setResults(found);
    }
    setSearched(true);
  }

  return (
    <div className="space-y-8">
      <FilterPanel
        neighborhoods={neighborhoods}
        value={filters}
        onChange={setFilters}
        onSubmit={() => runSearch(4)}
        onLucky={lucky}
      />

      {searched ? (
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <StreetSign tone={results && results.length > 0 ? "green" : "red"}>
              {results && results.length > 0
                ? `${results.length} STOP${results.length === 1 ? "" : "S"}`
                : "NO MATCHES"}
            </StreetSign>
            {results && results.length > 0 ? (
              <button
                type="button"
                className="font-mono text-xs font-bold uppercase tracking-widest text-subway underline underline-offset-4"
                onClick={() => runSearch(4)}
              >
                Shuffle again →
              </button>
            ) : null}
          </div>

          {results && results.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {results.map((place, i) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  rotate={i % 2 === 0 ? -0.5 : 0.5}
                />
              ))}
            </div>
          ) : (
            <div className="border-4 border-dashed border-asphalt bg-concrete px-5 py-10 text-center">
              <p className="font-pixel text-[10px] text-traffic">DEAD END</p>
              <p className="mt-3 font-display text-2xl">Nothing matched.</p>
              <p className="mt-2 text-sm text-asphalt/65">
                Loosen a filter or hit &ldquo;I&apos;m feeling lucky.&rdquo;
              </p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
