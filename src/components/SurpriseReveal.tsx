"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { StreetSign } from "@/components/arcade/StreetSign";
import { places } from "@/data";
import { getNeighborhoods } from "@/lib/filters";
import { surprisePick } from "@/lib/recommendations";
import { CATEGORY_ROUTE } from "@/lib/theme";
import {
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
    }, 1400);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="warning-panel space-y-4 p-5 md:p-6">
        <p className="font-pixel text-[9px]">⚠ INSERT COIN TO CONTINUE</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="label-caps !text-asphalt/70">Budget</span>
            <select
              className="w-full border-[3px] border-asphalt bg-white px-3 py-2.5 font-mono text-sm"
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
            <span className="label-caps !text-asphalt/70">Neighborhood</span>
            <select
              className="w-full border-[3px] border-asphalt bg-white px-3 py-2.5 font-mono text-sm"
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
          className="btn-primary w-full !bg-traffic !outline-traffic !py-4 !text-base"
          onClick={reveal}
          disabled={phase === "shuffling"}
        >
          {phase === "shuffling"
            ? "SPINNING…"
            : "I'M TIRED OF MAKING DECISIONS →"}
        </button>
      </div>

      <div className="relative mt-8 min-h-[280px]">
        {phase === "shuffling" ? (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="relative h-44 w-36">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 animate-shuffle border-4 border-asphalt bg-sign"
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    transform: `rotate(${(i - 1) * 8}deg)`,
                  }}
                >
                  <div className="flex h-full items-center justify-center font-pixel text-[10px] text-taxi">
                    ???
                  </div>
                </div>
              ))}
            </div>
            <p className="font-pixel text-[10px] text-asphalt animate-blink">
              FINDING YOUR SIGN…
            </p>
          </div>
        ) : null}

        {phase === "revealed" && pick ? (
          <div className="animate-pop overflow-hidden border-4 border-asphalt bg-white shadow-[8px_8px_0_#087443]">
            <div className="relative aspect-[16/10]">
              <Image
                src={pick.imageUrl}
                alt={pick.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 640px"
              />
              <div className="absolute left-3 top-3">
                <StreetSign tone="yellow">★ THIS IS YOUR SIGN</StreetSign>
              </div>
            </div>
            <div className="space-y-3 border-t-4 border-asphalt p-5 md:p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-sign">
                {pick.neighborhood} · {CATEGORY_ROUTE[pick.category].label} ·{" "}
                {PRICE_LABELS[pick.priceLevel]}
              </p>
              <h2 className="font-display text-3xl md:text-4xl">{pick.name}</h2>
              <p className="text-asphalt/75">{pick.whyWeLoveIt}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={`/places/${pick.slug}`} className="btn-primary">
                  ACCEPT →
                </Link>
                <button type="button" className="btn-secondary" onClick={reveal}>
                  TRY AGAIN
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {phase === "idle" ? (
          <p className="py-10 text-center font-mono text-sm uppercase tracking-widest text-asphalt/40">
            Optional filters ↑ then smash the big button
          </p>
        ) : null}
      </div>
    </div>
  );
}
