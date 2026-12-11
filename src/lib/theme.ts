import type { PlaceCategory, QuestType } from "./types";

export const CATEGORY_ROUTE: Record<
  PlaceCategory,
  { letter: string; color: string; label: string; short: string }
> = {
  "eat-drink": {
    letter: "E",
    color: "bg-traffic text-white",
    label: "Eat & Drink",
    short: "EAT",
  },
  "coffee-bakeries": {
    letter: "C",
    color: "bg-taxi text-asphalt",
    label: "Coffee & Bakeries",
    short: "CAFE",
  },
  nightlife: {
    letter: "N",
    color: "bg-subway text-white",
    label: "Nightlife",
    short: "NITE",
  },
  "arts-culture": {
    letter: "A",
    color: "bg-sign text-white",
    label: "Arts & Culture",
    short: "ARTS",
  },
  "shopping-vintage": {
    letter: "S",
    color: "bg-asphalt text-taxi",
    label: "Shopping & Vintage",
    short: "SHOP",
  },
  outdoors: {
    letter: "O",
    color: "bg-sign text-white",
    label: "Outdoors",
    short: "OUT",
  },
  experiences: {
    letter: "X",
    color: "bg-traffic text-white",
    label: "Experiences",
    short: "XP",
  },
};

export const QUEST_ROUTE: Record<QuestType, { color: string; label: string }> = {
  food: { color: "bg-traffic text-white", label: "FOOD" },
  neighborhood: { color: "bg-sign text-white", label: "HOOD" },
  social: { color: "bg-subway text-white", label: "SOCIAL" },
  date: { color: "bg-taxi text-asphalt", label: "DATE" },
  budget: { color: "bg-asphalt text-taxi", label: "BUDGET" },
  chaos: { color: "bg-traffic text-white", label: "CHAOS" },
};

export const NAV_ROUTES = [
  { href: "/explore", label: "EXPLORE", color: "bg-sign", code: "1" },
  { href: "/plan", label: "PLAN", color: "bg-subway", code: "2" },
  { href: "/side-quests", label: "QUESTS", color: "bg-traffic", code: "3" },
  { href: "/saved", label: "SAVED", color: "bg-taxi text-asphalt", code: "4" },
] as const;
