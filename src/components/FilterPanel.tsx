"use client";

import type { PlanFilters } from "@/lib/types";

type FilterPanelProps = {
  neighborhoods: string[];
  value: PlanFilters;
  onChange: (next: PlanFilters) => void;
  onSubmit: () => void;
  onLucky: () => void;
};

const CHIP =
  "border-2 border-asphalt bg-white px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wide shadow-[2px_2px_0_#172923] transition hover:bg-taxi data-[on=true]:bg-sign data-[on=true]:text-white";

export function FilterPanel({
  neighborhoods,
  value,
  onChange,
  onSubmit,
  onLucky,
}: FilterPanelProps) {
  function update<K extends keyof PlanFilters>(key: K, val: PlanFilters[K]) {
    onChange({ ...value, [key]: val });
  }

  return (
    <div className="border-4 border-asphalt bg-concrete p-4 shadow-[6px_6px_0_#1769AA] md:p-6">
      <p className="mb-4 font-pixel text-[9px] text-subway">SET YOUR FILTERS</p>

      <div className="space-y-5">
        <fieldset>
          <legend className="label-caps mb-2">Mood</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["", "Any"],
                ["chill", "Chill"],
                ["lively", "Lively"],
                ["romantic", "Romantic"],
                ["adventurous", "Adventure"],
                ["cultural", "Culture"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id || "any-mood"}
                type="button"
                data-on={String((value.mood || "") === id)}
                className={CHIP}
                onClick={() => update("mood", id)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label-caps mb-2">Activity</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["", "Anything"],
                ["eat", "Eat"],
                ["drink", "Drink"],
                ["explore", "Explore"],
                ["shop", "Shop"],
                ["experience", "Experience"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id || "any-act"}
                type="button"
                data-on={String((value.activity || "") === id)}
                className={CHIP}
                onClick={() => update("activity", id)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label-caps mb-2">Budget</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["flexible", "Flexible"],
                ["free", "Free"],
                ["under15", "<$15"],
                ["under25", "<$25"],
                ["under50", "<$50"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                data-on={String((value.budget || "flexible") === id)}
                className={CHIP}
                onClick={() => update("budget", id)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label-caps mb-2">Who&apos;s coming?</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["", "Anyone"],
                ["solo", "Solo"],
                ["date", "Date"],
                ["friends", "Friends"],
                ["family", "Family"],
                ["visitors", "Visitors"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id || "anyone"}
                type="button"
                data-on={String((value.occasion || "") === id)}
                className={CHIP}
                onClick={() => update("occasion", id)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block space-y-1.5">
          <span className="label-caps">Neighborhood</span>
          <select
            className="w-full border-[3px] border-asphalt bg-white px-3 py-3 font-mono text-sm outline-none focus:bg-taxi/30"
            value={value.neighborhood ?? ""}
            onChange={(e) => update("neighborhood", e.target.value)}
          >
            <option value="">Anywhere in NYC</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={onSubmit}>
          SHOW OPTIONS →
        </button>
        <button type="button" className="btn-secondary" onClick={onLucky}>
          ★ I&apos;M FEELING LUCKY
        </button>
      </div>
    </div>
  );
}
