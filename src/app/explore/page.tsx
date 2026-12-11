import { ExploreClient } from "@/components/ExploreClient";
import { StreetSign } from "@/components/arcade/StreetSign";

type ExplorePageProps = {
  searchParams: Promise<{ category?: string; collection?: string }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StreetSign tone="green">ROUTE 1 · EXPLORE</StreetSign>
      <h1 className="mt-3 font-display text-4xl leading-none md:text-5xl">
        PLACES WORTH
        <br />
        DISCOVERING
      </h1>
      <p className="mt-3 max-w-xl text-asphalt/70">
        Curated stops with a reason to exist — not another wall of ratings.
      </p>
      <div className="mt-8">
        <ExploreClient
          initialCategory={params.category}
          initialCollection={params.collection}
        />
      </div>
    </div>
  );
}
