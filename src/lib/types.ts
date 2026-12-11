export type PriceLevel = 1 | 2 | 3 | 4;

export type PlaceCategory =
  | "eat-drink"
  | "coffee-bakeries"
  | "nightlife"
  | "arts-culture"
  | "shopping-vintage"
  | "outdoors"
  | "experiences";

export type Mood = "chill" | "lively" | "romantic" | "adventurous" | "cultural";
export type Activity = "eat" | "drink" | "explore" | "shop" | "experience";
export type Occasion = "solo" | "date" | "friends" | "family" | "visitors";
export type When = "now" | "afternoon" | "evening" | "weekend";
export type Budget = "free" | "under15" | "under25" | "under50" | "flexible";

export type Place = {
  id: string;
  slug: string;
  name: string;
  neighborhood: string;
  borough: string;
  category: PlaceCategory;
  priceLevel: PriceLevel;
  description: string;
  whyWeLoveIt: string;
  tags: string[];
  bestFor: Occasion[];
  moods: Mood[];
  activities: Activity[];
  address: string;
  website?: string;
  instagram?: string;
  googleMapsUrl: string;
  imageUrl: string;
  featured?: boolean;
};

export type QuestType =
  | "food"
  | "neighborhood"
  | "social"
  | "date"
  | "budget"
  | "chaos";

export type Quest = {
  id: string;
  slug: string;
  number: number;
  title: string;
  type: QuestType;
  duration: string;
  mission: string;
  rules: string[];
  tags: string[];
  imageUrl: string;
};

export type Collection = {
  id: string;
  slug: string;
  title: string;
  description: string;
  placeIds: string[];
  imageUrl: string;
  rotate?: number;
};

export type PlanFilters = {
  mood?: Mood | "";
  activity?: Activity | "";
  neighborhood?: string;
  budget?: Budget | "";
  occasion?: Occasion | "";
  when?: When | "";
};

export const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  "eat-drink": "Eat & Drink",
  "coffee-bakeries": "Coffee & Bakeries",
  nightlife: "Nightlife",
  "arts-culture": "Arts & Culture",
  "shopping-vintage": "Shopping & Vintage",
  outdoors: "Outdoors",
  experiences: "Experiences",
};

export const PRICE_LABELS: Record<PriceLevel, string> = {
  1: "$",
  2: "$$",
  3: "$$$",
  4: "$$$$",
};

export const QUEST_TYPE_LABELS: Record<QuestType, string> = {
  food: "Food missions",
  neighborhood: "Neighborhood exploration",
  social: "Social challenges",
  date: "Date night",
  budget: "Budget adventures",
  chaos: "Random chaos",
};
