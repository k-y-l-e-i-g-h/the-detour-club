import Link from "next/link";
import { CollageHero } from "@/components/collage/CollageHero";
import { CollectionSection } from "@/components/CollectionSection";
import { StampLabel } from "@/components/collage/StampLabel";
import { collections } from "@/data";

export default function HomePage() {
  return (
    <>
      <CollageHero />
      <CollectionSection collections={collections} />

      <section className="border-t border-ink/10 bg-forest px-4 py-14 text-paper md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <StampLabel variant="coral" className="border-coral text-coral">
              Can&apos;t decide?
            </StampLabel>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">
              Let the club pick for you.
            </h2>
            <p className="mt-2 max-w-md text-paper/75">
              One recommendation. A little drama. Zero group-chat spiral.
            </p>
          </div>
          <Link
            href="/surprise"
            className="inline-flex bg-coral px-5 py-3 text-sm font-bold uppercase tracking-wide text-ink shadow-[4px_4px_0_rgba(0,0,0,0.25)]"
          >
            Surprise me
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/plan"
            className="border-2 border-ink/15 bg-sand/40 p-6 transition hover:-translate-y-0.5 hover:border-forest"
          >
            <p className="label-caps">Core</p>
            <h3 className="mt-2 font-serif text-3xl">Find a plan</h3>
            <p className="mt-2 text-ink/70">
              Filter by mood, budget, neighborhood, and who&apos;s coming. Get a
              short list — not a hundred tabs.
            </p>
          </Link>
          <Link
            href="/side-quests"
            className="border-2 border-dashed border-coral/60 bg-paper p-6 transition hover:-translate-y-0.5"
          >
            <p className="label-caps text-coral">Bonus</p>
            <h3 className="mt-2 font-serif text-3xl">Side quests</h3>
            <p className="mt-2 text-ink/70">
              Turn an outing into a mission. Food crawls, thrift challenges, and
              delightful chaos.
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
