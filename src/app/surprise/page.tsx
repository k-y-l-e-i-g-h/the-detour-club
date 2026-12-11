import { SurpriseReveal } from "@/components/SurpriseReveal";
import { StreetSign } from "@/components/arcade/StreetSign";

export default function SurprisePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-8 text-center">
        <StreetSign tone="yellow">★ BONUS ROUND</StreetSign>
        <h1 className="mt-4 font-display text-4xl leading-none md:text-5xl">
          DECISION FATIGUE
          <br />
          ENDS HERE
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-asphalt/70">
          Optional filters. One recommendation. Accept it — or spin again.
        </p>
      </div>
      <SurpriseReveal />
    </div>
  );
}
