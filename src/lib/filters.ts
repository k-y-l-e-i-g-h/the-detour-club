import type { Budget, Place, PlanFilters, PriceLevel } from "./types";

function budgetMatches(priceLevel: PriceLevel, budget?: Budget | ""): boolean {
  if (!budget || budget === "flexible") return true;
  if (budget === "free") return priceLevel === 1;
  if (budget === "under15") return priceLevel <= 1;
  if (budget === "under25") return priceLevel <= 2;
  if (budget === "under50") return priceLevel <= 3;
  return true;
}

export function filterPlaces(places: Place[], filters: PlanFilters): Place[] {
  return places.filter((place) => {
    if (filters.mood && !place.moods.includes(filters.mood)) return false;
    if (filters.activity && !place.activities.includes(filters.activity))
      return false;
    if (
      filters.neighborhood &&
      filters.neighborhood !== "anywhere" &&
      place.neighborhood.toLowerCase() !== filters.neighborhood.toLowerCase()
    ) {
      return false;
    }
    if (!budgetMatches(place.priceLevel, filters.budget)) return false;
    if (filters.occasion && !place.bestFor.includes(filters.occasion))
      return false;
    return true;
  });
}

export function getNeighborhoods(places: Place[]): string[] {
  return [...new Set(places.map((p) => p.neighborhood))].sort();
}

export function getPlacesByCategory(
  places: Place[],
  category: string,
): Place[] {
  return places.filter((p) => p.category === category);
}

export function getPlacesByIds(places: Place[], ids: string[]): Place[] {
  const map = new Map(places.map((p) => [p.id, p]));
  return ids.map((id) => map.get(id)).filter(Boolean) as Place[];
}

export function getPlaceBySlug(
  places: Place[],
  slug: string,
): Place | undefined {
  return places.find((p) => p.slug === slug);
}
