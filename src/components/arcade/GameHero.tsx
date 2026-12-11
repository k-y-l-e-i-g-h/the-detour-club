import Image from "next/image";
import Link from "next/link";
import { PixelIcon } from "./PixelIcon";
import { RouteBadge } from "./RouteBadge";
import { StreetSign } from "./StreetSign";
import { CATEGORY_ROUTE } from "@/lib/theme";
import type { PlaceCategory } from "@/lib/types";

const CATEGORIES: PlaceCategory[] = [
  "eat-drink",
  "coffee-bakeries",
  "nightlife",
  "shopping-vintage",
  "arts-culture",
  "outdoors",
  "experiences",
];

const ICONS: Record<PlaceCategory, "pizza" | "coffee" | "moon" | "bag" | "art" | "tree" | "star"> = {
  "eat-drink": "pizza",
  "coffee-bakeries": "coffee",
  nightlife: "moon",
  "shopping-vintage": "bag",
  "arts-culture": "art",
  outdoors: "tree",
  experiences: "star",
};

export function GameHero() {
  return (
    <section className="relative overflow-hidden border-b-4 border-asphalt">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-sign/10 max-md:hidden" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.15fr_0.85fr] md:items-center md:px-6 md:py-14">
        <div className="animate-settle">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <StreetSign tone="yellow">NYC DOT × ARCADE</StreetSign>
            <span className="font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
              SYSTEM ONLINE
            </span>
          </div>

          <h1 className="font-display text-5xl leading-[0.92] text-asphalt md:text-7xl">
            WHERE TO
            <br />
            <span className="text-sign">NEXT?</span>
          </h1>

          <p className="mt-4 max-w-md text-lg text-asphalt/75">
            Good places. Weird plans. Unexpected detours.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/plan" className="btn-primary">
              FIND YOUR NEXT STOP →
            </Link>
            <Link href="/surprise" className="btn-secondary">
              ★ SURPRISE ME
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const route = CATEGORY_ROUTE[cat];
              return (
                <Link
                  key={cat}
                  href={`/explore?category=${cat}`}
                  className="group flex items-center gap-2 border-2 border-asphalt bg-white px-2 py-1.5 shadow-[2px_2px_0_#172923] transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#172923]"
                >
                  <RouteBadge
                    letter={route.letter}
                    size="sm"
                    className={route.color}
                  />
                  <span className="font-mono text-[10px] font-bold tracking-wide">
                    {route.short}
                  </span>
                  <PixelIcon
                    name={ICONS[cat]}
                    className="h-4 w-4 text-asphalt/70 group-hover:text-sign"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto h-[320px] w-full max-w-sm animate-settle-delay md:h-[400px]">
          <div className="absolute left-2 top-4 sign-panel z-10 px-3 py-2">
            <p className="font-mono text-[9px] tracking-widest text-white/80">
              EXIT 12
            </p>
            <p className="font-display text-sm leading-none">NEXT STOP →</p>
          </div>

          <div className="absolute right-0 top-0 z-0 h-44 w-40 overflow-hidden border-4 border-asphalt shadow-[6px_6px_0_#172923] md:h-52 md:w-48">
            <Image
              src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80"
              alt="NYC skyline"
              fill
              className="object-cover"
              sizes="200px"
              priority
            />
          </div>

          <div className="absolute bottom-16 left-0 z-10 h-40 w-48 -rotate-3 overflow-hidden border-4 border-asphalt shadow-[6px_6px_0_#E94B35] md:h-48 md:w-56">
            <Image
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80"
              alt="Pizza"
              fill
              className="object-cover"
              sizes="220px"
              priority
            />
            <span className="absolute bottom-2 left-2 bg-taxi px-2 py-0.5 font-pixel text-[8px] text-asphalt">
              +10 XP
            </span>
          </div>

          <div className="absolute bottom-2 right-2 z-20 warning-panel rotate-2 px-3 py-2">
            <p className="font-pixel text-[8px]">⚠ DETOUR</p>
            <p className="font-display text-xs">AHEAD</p>
          </div>

          <div className="absolute right-8 top-36 animate-bounce-sign text-subway">
            <PixelIcon name="taxi" className="h-10 w-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
