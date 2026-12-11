"use client";

import type { PlanFilters } from "@/lib/types";

type FilterPanelProps = {
  neighborhoods: string[];
  value: PlanFilters;
  onChange: (next: PlanFilters) => void;
  onSubmit: () => void;
  onLucky: () => void;
};

const selectClass =
  "w-full border-2 border-ink/15 bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-forest";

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
    <div className="relative border-2 border-dashed border-ink/20 bg-sand/40 p-4 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="block space-y-1.5">
          <span className="label-caps">What are you in the mood for?</span>
          <select
            className={selectClass}
            value={value.mood ?? ""}
            onChange={(e) => update("mood", e.target.value as PlanFilters["mood"])}
          >
            <option value="">Any mood</option>
            <option value="chill">Chill</option>
            <option value="lively">Lively</option>
            <option value="romantic">Romantic</option>
            <option value="adventurous">Adventurous</option>
            <option value="cultural">Cultural</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="label-caps">What do you want to do?</span>
          <select
            className={selectClass}
            value={value.activity ?? ""}
            onChange={(e) =>
              update("activity", e.target.value as PlanFilters["activity"])
            }
          >
            <option value="">Anything</option>
            <option value="eat">Eat</option>
            <option value="drink">Drink</option>
            <option value="explore">Explore</option>
            <option value="shop">Shop</option>
            <option value="experience">Experience</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="label-caps">Where?</span>
          <select
            className={selectClass}
            value={value.neighborhood ?? ""}
            onChange={(e) => update("neighborhood", e.target.value)}
          >
            <option value="">Anywhere</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="label-caps">Budget?</span>
          <select
            className={selectClass}
            value={value.budget ?? ""}
            onChange={(e) =>
              update("budget", e.target.value as PlanFilters["budget"])
            }
          >
            <option value="flexible">Flexible</option>
            <option value="free">Free</option>
            <option value="under15">Under $15</option>
            <option value="under25">Under $25</option>
            <option value="under50">Under $50</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="label-caps">Who&apos;s coming?</span>
          <select
            className={selectClass}
            value={value.occasion ?? ""}
            onChange={(e) =>
              update("occasion", e.target.value as PlanFilters["occasion"])
            }
          >
            <option value="">Anyone</option>
            <option value="solo">Solo</option>
            <option value="date">Date</option>
            <option value="friends">Friends</option>
            <option value="family">Family</option>
            <option value="visitors">Visitors</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="label-caps">When?</span>
          <select
            className={selectClass}
            value={value.when ?? ""}
            onChange={(e) => update("when", e.target.value as PlanFilters["when"])}
          >
            <option value="">Whenever</option>
            <option value="now">Now</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
            <option value="weekend">Weekend</option>
          </select>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={onSubmit}>
          Show me options
        </button>
        <button type="button" className="btn-secondary" onClick={onLucky}>
          I&apos;m feeling lucky
        </button>
      </div>
    </div>
  );
}
