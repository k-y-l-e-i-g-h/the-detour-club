import collectionsData from "./collections.json";
import placesData from "./places.json";
import questsData from "./quests.json";
import type { Collection, Place, Quest } from "@/lib/types";

export const places = placesData as Place[];
export const quests = questsData as Quest[];
export const collections = collectionsData as Collection[];
