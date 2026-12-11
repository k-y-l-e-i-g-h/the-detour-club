"use client";

const PLACES_KEY = "detour-saved-places";
const QUESTS_KEY = "detour-saved-quests";

function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(key: string, ids: string[]) {
  localStorage.setItem(key, JSON.stringify(ids));
}

export function getSavedPlaceIds(): string[] {
  return read(PLACES_KEY);
}

export function getSavedQuestIds(): string[] {
  return read(QUESTS_KEY);
}

export function isPlaceSaved(id: string): boolean {
  return getSavedPlaceIds().includes(id);
}

export function isQuestSaved(id: string): boolean {
  return getSavedQuestIds().includes(id);
}

export function toggleSavedPlace(id: string): boolean {
  const current = getSavedPlaceIds();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  write(PLACES_KEY, next);
  return next.includes(id);
}

export function toggleSavedQuest(id: string): boolean {
  const current = getSavedQuestIds();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  write(QUESTS_KEY, next);
  return next.includes(id);
}
