"use client";

import { useEffect, useState } from "react";
import {
  isPlaceSaved,
  isQuestSaved,
  toggleSavedPlace,
  toggleSavedQuest,
} from "@/lib/saved";

type SaveButtonProps = {
  id: string;
  type: "place" | "quest";
  className?: string;
};

export function SaveButton({ id, type, className = "" }: SaveButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(type === "place" ? isPlaceSaved(id) : isQuestSaved(id));
  }, [id, type]);

  return (
    <button
      type="button"
      className={`btn-secondary ${className}`}
      onClick={() => {
        const next =
          type === "place" ? toggleSavedPlace(id) : toggleSavedQuest(id);
        setSaved(next);
      }}
    >
      {saved ? "Saved ✓" : "Save"}
    </button>
  );
}
