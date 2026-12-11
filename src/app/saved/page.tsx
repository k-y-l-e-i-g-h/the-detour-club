"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { StreetSign } from "@/components/arcade/StreetSign";
import { PlaceCard } from "@/components/PlaceCard";
import { QuestCard } from "@/components/QuestCard";
import { places, quests } from "@/data";
import { getSavedPlaceIds, getSavedQuestIds } from "@/lib/saved";

export default function SavedPage() {
  const [placeIds, setPlaceIds] = useState<string[]>([]);
  const [questIds, setQuestIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPlaceIds(getSavedPlaceIds());
    setQuestIds(getSavedQuestIds());
    setReady(true);
  }, []);

  const savedPlaces = places.filter((p) => placeIds.includes(p.id));
  const savedQuests = quests.filter((q) => questIds.includes(q.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StreetSign tone="yellow">ROUTE 4 · SAVED</StreetSign>
      <h1 className="mt-3 font-display text-4xl leading-none md:text-5xl">
        YOUR LITTLE
        <br />
        COLLECTION
      </h1>
      <p className="mt-3 max-w-xl text-asphalt/70">
        Bookmarks stay on this browser for now — no account required.
      </p>

      {!ready ? (
        <p className="mt-10 font-pixel text-[10px] text-asphalt/50">LOADING…</p>
      ) : (
        <>
          <section className="mt-10">
            <h2 className="font-display text-2xl">PLACES</h2>
            {savedPlaces.length > 0 ? (
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedPlaces.map((place) => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <div className="mt-4 border-4 border-dashed border-asphalt/30 bg-concrete px-4 py-8 text-sm text-asphalt/60">
                No saved places yet.{" "}
                <Link href="/explore" className="font-bold text-sign underline">
                  Explore
                </Link>{" "}
                or try{" "}
                <Link href="/#deck" className="font-bold text-sign underline">
                  Deck Mode
                </Link>
                .
              </div>
            )}
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl">QUESTS</h2>
            {savedQuests.length > 0 ? (
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {savedQuests.map((quest) => (
                  <QuestCard key={quest.id} quest={quest} />
                ))}
              </div>
            ) : (
              <div className="mt-4 border-4 border-dashed border-asphalt/30 bg-concrete px-4 py-8 text-sm text-asphalt/60">
                No saved quests yet.{" "}
                <Link
                  href="/side-quests"
                  className="font-bold text-traffic underline"
                >
                  Browse side quests
                </Link>
                .
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
