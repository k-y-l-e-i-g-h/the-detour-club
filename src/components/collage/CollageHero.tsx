import Link from "next/link";
import { StampLabel } from "./StampLabel";
import { TapeStrip } from "./TapeStrip";
import { TornPhoto } from "./TornPhoto";

const QUICK_FILTERS = [
  { label: "Eat", href: "/explore?category=eat-drink", rotate: -2 },
  { label: "Drink", href: "/explore?category=nightlife", rotate: 1 },
  { label: "Explore", href: "/explore?category=outdoors", rotate: -1 },
  { label: "Shop", href: "/explore?category=shopping-vintage", rotate: 2 },
  { label: "Do", href: "/explore?category=experiences", rotate: -3 },
] as const;

export function CollageHero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,124,85,0.12),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(52,79,67,0.1),transparent_40%)]" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-6 md:py-16">
        <div className="relative z-10 max-w-xl animate-settle">
          <StampLabel variant="forest" rotate={-4} className="mb-4">
            NYC · The Detour Club
          </StampLabel>
          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight text-ink md:text-7xl">
            What&apos;s the move?
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75 md:text-lg">
            Good coffee, questionable decisions, hidden gems, and everything in
            between. Find your next NYC adventure.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/plan" className="btn-primary">
              Find a plan
            </Link>
            <Link href="/surprise" className="btn-secondary">
              Surprise me
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {QUICK_FILTERS.map((filter) => (
              <Link
                key={filter.label}
                href={filter.href}
                className="stamp-chip"
                style={{ transform: `rotate(${filter.rotate}deg)` }}
              >
                {filter.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mx-auto h-[340px] w-full max-w-md animate-settle-delay md:h-[420px]">
          <TapeStrip className="left-10 top-6" rotate={-12} tone="coral" />
          <TornPhoto
            src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80"
            alt="New York City skyline"
            className="absolute left-0 top-8 h-48 w-40 md:h-56 md:w-48"
            rotate={-6}
            priority
          />
          <TornPhoto
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80"
            alt="Pizza slice"
            className="absolute right-2 top-0 h-40 w-36 md:h-48 md:w-44"
            rotate={5}
            priority
          />
          <TornPhoto
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80"
            alt="Dimly lit bar"
            className="absolute bottom-2 left-12 h-44 w-52 md:h-52 md:w-60"
            rotate={-2}
          />
          <StampLabel
            variant="coral"
            rotate={8}
            className="absolute bottom-16 right-0 bg-paper/90"
          >
            Take the long way
          </StampLabel>
          <TapeStrip
            className="bottom-28 right-16"
            rotate={18}
            tone="mustard"
          />
        </div>
      </div>
    </section>
  );
}
