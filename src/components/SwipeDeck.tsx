"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { StreetSign } from "@/components/arcade/StreetSign";
import { places } from "@/data";
import { toggleSavedPlace } from "@/lib/saved";
import { shuffle } from "@/lib/recommendations";
import { CATEGORY_ROUTE } from "@/lib/theme";
import { PRICE_LABELS, type Place } from "@/lib/types";

type SwipeDeckProps = {
  seed?: Place[];
};

export function SwipeDeck({ seed }: SwipeDeckProps) {
  const deck = useMemo(
    () => shuffle(seed && seed.length > 0 ? seed : places.filter((p) => p.featured)),
    [seed],
  );
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [flash, setFlash] = useState<"save" | "pass" | null>(null);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);

  const current = deck[index];
  const next = deck[index + 1];
  const done = index >= deck.length;

  const advance = useCallback(
    (dir: "save" | "pass") => {
      if (!current) return;
      setFlash(dir);
      if (dir === "save") toggleSavedPlace(current.id);
      window.setTimeout(() => {
        setFlash(null);
        setOffset({ x: 0, y: 0 });
        setIndex((i) => i + 1);
      }, 220);
    },
    [current],
  );

  function onPointerDown(e: React.PointerEvent) {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setDragging(true);
    setStart({ x: e.clientX, y: e.clientY });
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging || !start) return;
    setOffset({ x: e.clientX - start.x, y: e.clientY - start.y });
  }

  function onPointerUp() {
    if (!dragging) return;
    setDragging(false);
    setStart(null);
    if (offset.x > 100) advance("save");
    else if (offset.x < -100) advance("pass");
    else if (offset.y < -80 && current) {
      window.location.href = `/places/${current.slug}`;
    } else {
      setOffset({ x: 0, y: 0 });
    }
  }

  if (done) {
    return (
      <div className="border-4 border-asphalt bg-sign px-5 py-10 text-center text-white shadow-[6px_6px_0_#172923]">
        <p className="font-pixel text-[10px] text-taxi">DECK CLEAR</p>
        <h3 className="mt-3 font-display text-2xl">Nice exploring.</h3>
        <p className="mt-2 text-sm text-white/80">
          Check Saved for keepers, or reshuffle the deck.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setIndex(0);
              setOffset({ x: 0, y: 0 });
            }}
          >
            Reshuffle
          </button>
          <Link href="/saved" className="btn-primary !outline-white">
            View Saved →
          </Link>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const route = CATEGORY_ROUTE[current.category];
  const rotation = offset.x * 0.04;

  return (
    <div className="relative mx-auto w-full max-w-md">
      <p className="mb-3 text-center font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
        Swipe right = save · left = pass · up = details
      </p>

      <div className="relative h-[420px]">
        {next ? (
          <div className="absolute inset-x-3 top-3 bottom-0 border-4 border-asphalt/30 bg-white shadow-[4px_4px_0_rgba(23,41,35,0.2)]" />
        ) : null}

        <div
          className="absolute inset-0 touch-none select-none border-4 border-asphalt bg-white shadow-[6px_6px_0_#172923]"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`,
            transition: dragging ? "none" : "transform 180ms ease",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="relative h-[62%] overflow-hidden bg-sand">
            <Image
              src={current.imageUrl}
              alt={current.name}
              fill
              className="pointer-events-none object-cover"
              sizes="400px"
              draggable={false}
            />
            {flash === "save" ? (
              <div className="absolute inset-0 flex items-center justify-center bg-sign/70 animate-pop">
                <span className="font-display text-3xl text-white">SAVE!</span>
              </div>
            ) : null}
            {flash === "pass" ? (
              <div className="absolute inset-0 flex items-center justify-center bg-traffic/70 animate-pop">
                <span className="font-display text-3xl text-white">PASS</span>
              </div>
            ) : null}
            <div className="absolute left-3 top-3">
              <StreetSign tone="green">{current.neighborhood}</StreetSign>
            </div>
          </div>
          <div className="space-y-2 p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
              {route.label} · {PRICE_LABELS[current.priceLevel]}
            </p>
            <h3 className="font-display text-2xl leading-tight">{current.name}</h3>
            <p className="line-clamp-2 text-sm text-asphalt/70">
              {current.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          className="btn-danger h-14 w-14 !p-0"
          onClick={() => advance("pass")}
          aria-label="Pass"
        >
          ✕
        </button>
        <Link
          href={`/places/${current.slug}`}
          className="btn-secondary flex h-14 items-center !px-4"
        >
          INFO
        </Link>
        <button
          type="button"
          className="btn-primary h-14 w-14 !p-0 !outline-sign"
          onClick={() => advance("save")}
          aria-label="Save"
        >
          ★
        </button>
      </div>
    </div>
  );
}
