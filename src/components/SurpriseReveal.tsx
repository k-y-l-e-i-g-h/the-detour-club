"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { StampLabel } from "@/components/collage/StampLabel";
import { places } from "@/data";
import { getNeighborhoods } from "@/lib/filters";
import { surprisePick } from "@/lib/recommendations";
import {
  CATEGORY_LABELS,
  PRICE_LABELS,
  type Budget,
  type Place,
  type PlanFilters,
} from "@/lib/types";

type Phase = "idle" | "shuffling" | "revealed";

export function SurpriseReveal() {
  const neighborhoods = useMemo(() => getNeighborhoods(places), []);
  const [budget, setBudget] = useState<Budget | "">("flexible");
  const [neighborhood, setNeighborhood] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [pick, setPick] = useState<Place | null>(null);

  function reveal() {
    const filters: PlanFilters = {
      budget: budget || "flexible",
      neighborhood: neighborhood || undefined,
    };
    setPhase("shuffling");
    window.setTimeout(() => {
      const next = surprisePick(places, filters) ?? surprisePick(places, {});
      setPick(next);
      setPhase("revealed");
    }, 1200);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="space-y-4 border-2 border-ink/15 bg-sand/30 p-5 md:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="label-caps">Budget (optional)</span>
            <select
              className="w-full border-2 border-ink/15 bg-paper px-3 py-2.5 text-sm"
              value={budget}
              onChange={(e) => setBudget(e.target.value as Budget | "")}
            >
              <option value="flexible">Flexible</option>
              <option value="free">Free</option>
              <option value="under15">Under $15</option>
              <option value="under25">Under $25</option>
              <option value="under50">Under $50</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="label-caps">Neighborhood (optional)</span>
            <select
              className="w-full border-2 border-ink/15 bg-paper px-3 py-2.5 text-sm"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
            >
              <option value="">Anywhere</option>
              {neighborhoods.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          className="btn-primary w-full !py-4 !text-base"
          onClick={reveal}
          disabled={phase === "shuffling"}
        >
          {phase === "shuffling"
            ? "Shuffling the deck…"
            : "I'm tired of making decisions."}
        </button>
      </div>

      <div className="relative mt-8 min-h-[280px]">
        {phase === "shuffling" ? (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="relative h-40 w-32">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 animate-shuffle border-2 border-ink/20 bg-paper shadow-md"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    transform: `rotate(${(i - 1) * 6}deg)`,
                  }}
                />
              ))}
            </div>
            <p className="font-serif text-xl italic text-ink/70">
              Finding your sign…
            </p>
          </div>
        ) : null}

        {phase === "revealed" && pick ? (
          <div className="animate-settle overflow-hidden border-2 border-ink bg-paper shadow-[8px_10px_0_rgba(52,79,67,0.2)]">
            <div className="relative aspect-[16/10]">
              <Image
                src={pick.imageUrl}
                alt={pick.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 640px"
              />
              <div className="absolute left-3 top-3">
                <StampLabel variant="coral" className="bg-paper">
                  This is your sign
                </StampLabel>
              </div>
            </div>
            <div className="space-y-3 p-5 md:p-6">
              <p className="label-caps text-forest">
                {pick.neighborhood} · {CATEGORY_LABELS[pick.category]} ·{" "}
                {PRICE_LABELS[pick.priceLevel]}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl">{pick.name}</h2>
              <p className="text-ink/75">{pick.whyWeLoveIt}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={`/places/${pick.slug}`} className="btn-primary">
                  Accept
                </Link>
                <button type="button" className="btn-secondary" onClick={reveal}>
                  Try again
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {phase === "idle" ? (
          <p className="py-10 text-center font-serif text-lg italic text-ink/50">
            Optional filters above. Then hit the big button and trust the detour.
          </p>
        ) : null}
      </div>
    </div>
  );
}
