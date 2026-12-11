import Image from "next/image";
import Link from "next/link";
import { GameHero } from "@/components/arcade/GameHero";
import { PixelIcon } from "@/components/arcade/PixelIcon";
import { SectionHeader } from "@/components/arcade/SectionHeader";
import { StreetSign } from "@/components/arcade/StreetSign";
import { CollectionSection } from "@/components/CollectionSection";
import { PlaceCard } from "@/components/PlaceCard";
import { SwipeDeck } from "@/components/SwipeDeck";
import { collections, places } from "@/data";

export default function HomePage() {
  const todaysDetour =
    places.find((p) => p.featured) ?? places[0];

  return (
    <>
      <GameHero />

      <section className="border-b-4 border-asphalt bg-subway px-4 py-12 text-white md:px-6 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <StreetSign tone="yellow">TODAY&apos;S DETOUR</StreetSign>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/70">
              Daily featured stop
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div className="relative aspect-[16/10] overflow-hidden border-4 border-white shadow-[6px_6px_0_#172923]">
              <Image
                src={todaysDetour.imageUrl}
                alt={todaysDetour.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-taxi">
                {todaysDetour.neighborhood} · {todaysDetour.borough}
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl">
                {todaysDetour.name}
              </h2>
              <p className="mt-3 text-white/80">{todaysDetour.whyWeLoveIt}</p>
              <Link
                href={`/places/${todaysDetour.slug}`}
                className="btn-secondary mt-6 inline-flex"
              >
                OPEN STOP →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="deck"
        className="mx-auto max-w-6xl border-b-4 border-asphalt px-4 py-12 md:px-6 md:py-16"
      >
        <SectionHeader
          eyebrow="Swipe to discover"
          title="DECK MODE"
          description="Swipe right to save, left to pass. Classic browse still lives on Explore."
          tone="red"
        />
        <SwipeDeck />
      </section>

      <CollectionSection collections={collections} />

      <section className="border-y-4 border-asphalt bg-sign px-4 py-14 text-white md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-pixel text-[9px] text-taxi">BONUS ROUND</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              CAN&apos;T DECIDE?
            </h2>
            <p className="mt-2 max-w-md text-white/80">
              One recommendation. Arcade drama. Zero group-chat spiral.
            </p>
          </div>
          <Link href="/surprise" className="btn-secondary">
            ★ SURPRISE ME →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <SectionHeader
          eyebrow="Featured stops"
          title="WORTH THE TRIP"
          tone="green"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places
            .filter((p) => p.featured)
            .slice(0, 3)
            .map((place, i) => (
              <PlaceCard
                key={place.id}
                place={place}
                rotate={((i % 3) - 1) * 0.6}
              />
            ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/plan"
            className="group border-4 border-asphalt bg-white p-6 shadow-[5px_5px_0_#1769AA] transition hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 text-subway">
              <PixelIcon name="arrow" className="h-8 w-8" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest">
                Route 2 · Plan
              </p>
            </div>
            <h3 className="mt-3 font-display text-2xl">FIND A PLAN</h3>
            <p className="mt-2 text-asphalt/70">
              Mood, budget, neighborhood, crew size. Short list. No endless scroll.
            </p>
          </Link>
          <Link
            href="/side-quests"
            className="group border-4 border-asphalt bg-traffic p-6 text-white shadow-[5px_5px_0_#172923] transition hover:-translate-y-1"
          >
            <div className="flex items-center gap-3">
              <PixelIcon name="star" className="h-8 w-8 text-taxi" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-taxi">
                Route 3 · Quests
              </p>
            </div>
            <h3 className="mt-3 font-display text-2xl">SIDE QUESTS</h3>
            <p className="mt-2 text-white/85">
              Food crawls, thrift challenges, and delightful chaos. Accept mission.
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
