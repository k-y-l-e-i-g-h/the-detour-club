import { PlanFinder } from "@/components/PlanFinder";
import { StreetSign } from "@/components/arcade/StreetSign";

export default function PlanPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StreetSign tone="blue">ROUTE 2 · FIND A PLAN</StreetSign>
      <h1 className="mt-3 font-display text-4xl leading-none md:text-5xl">
        TELL US THE VIBE.
        <br />
        WE&apos;LL KEEP IT SHORT.
      </h1>
      <p className="mt-3 max-w-xl text-asphalt/70">
        A handful of curated options — not a hundred tabs of maybe.
      </p>
      <div className="mt-8">
        <PlanFinder />
      </div>
    </div>
  );
}
