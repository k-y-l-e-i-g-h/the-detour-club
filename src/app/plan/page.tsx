import { PlanFinder } from "@/components/PlanFinder";
import { StampLabel } from "@/components/collage/StampLabel";

export default function PlanPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StampLabel variant="mustard">Find a plan</StampLabel>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">
        Tell us the vibe. We&apos;ll keep it short.
      </h1>
      <p className="mt-3 max-w-xl text-ink/70">
        A handful of curated options — not a hundred tabs of maybe.
      </p>
      <div className="mt-8">
        <PlanFinder />
      </div>
    </div>
  );
}
