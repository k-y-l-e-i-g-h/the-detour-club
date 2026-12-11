"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlaceCard } from "@/components/PlaceCard";
import { QuestCard } from "@/components/QuestCard";
import { StampLabel } from "@/components/collage/StampLabel";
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
      <StampLabel variant="forest">Saved</StampLabel>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Your little collection</h1>
      <p className="mt-3 max-w-xl text-ink/70">
        Bookmarks stay on this browser for now — no account required.
      </p>

      {!ready ? (
        <p className="mt-10 text-ink/50">Loading saved items…</p>
      ) : (
        <>
          <section className="mt-10">
            <h2 className="font-serif text-2xl">Places</h2>
            {savedPlaces.length > 0 ? (
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedPlaces.map((place) => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <div className="mt-4 border-2 border-dashed border-ink/15 px-4 py-8 text-sm text-ink/60">
                No saved places yet.{" "}
                <Link href="/explore" className="font-semibold text-forest underline">
                  Explore
                </Link>{" "}
                and tap Save on anything you like.
              </div>
            )}
          </section>

          <section className="mt-12">
            <h2 className="font-serif text-2xl">Quests</h2>
            {savedQuests.length > 0 ? (
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {savedQuests.map((quest) => (
                  <QuestCard key={quest.id} quest={quest} />
                ))}
              </div>
            ) : (
              <div className="mt-4 border-2 border-dashed border-ink/15 px-4 py-8 text-sm text-ink/60">
                No saved quests yet.{" "}
                <Link
                  href="/side-quests"
                  className="font-semibold text-forest underline"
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
