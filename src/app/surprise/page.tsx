import { SurpriseReveal } from "@/components/SurpriseReveal";
import { StampLabel } from "@/components/collage/StampLabel";

export default function SurprisePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-8 text-center">
        <StampLabel variant="coral" rotate={-2}>
          Surprise me
        </StampLabel>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          Decision fatigue ends here.
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-ink/70">
          Optional filters. One recommendation. Accept it — or shuffle again.
        </p>
      </div>
      <SurpriseReveal />
    </div>
  );
}
