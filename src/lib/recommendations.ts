import { filterPlaces } from "./filters";
import type { Place, PlanFilters } from "./types";

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function recommendPlaces(
  places: Place[],
  filters: PlanFilters,
  count = 4,
): Place[] {
  const matched = filterPlaces(places, filters);
  return shuffle(matched).slice(0, count);
}

export function surprisePick(
  places: Place[],
  filters: PlanFilters,
): Place | null {
  const picks = recommendPlaces(places, filters, 1);
  return picks[0] ?? null;
}
