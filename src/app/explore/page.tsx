import { ExploreClient } from "@/components/ExploreClient";
import { StampLabel } from "@/components/collage/StampLabel";

type ExplorePageProps = {
  searchParams: Promise<{ category?: string; collection?: string }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StampLabel variant="forest">Explore</StampLabel>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">
        Places worth discovering
      </h1>
      <p className="mt-3 max-w-xl text-ink/70">
        Curated recommendations with a reason to exist — not another wall of
        ratings.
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
