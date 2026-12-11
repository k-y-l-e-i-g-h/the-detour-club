import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PixelIcon } from "@/components/arcade/PixelIcon";
import { StreetSign } from "@/components/arcade/StreetSign";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { quests } from "@/data";
import { QUEST_ROUTE } from "@/lib/theme";

type QuestPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return quests.map((quest) => ({ slug: quest.slug }));
}

export default async function QuestDetailPage({ params }: QuestPageProps) {
  const { slug } = await params;
  const quest = quests.find((q) => q.slug === slug);
  if (!quest) notFound();
  const route = QUEST_ROUTE[quest.type];

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <Link
        href="/side-quests"
        className="font-mono text-xs font-bold uppercase tracking-widest text-traffic underline underline-offset-4"
      >
        ← All side quests
      </Link>

      <div className="relative mt-5 aspect-[16/9] overflow-hidden border-4 border-asphalt shadow-[6px_6px_0_#E94B35]">
        <Image
          src={quest.imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className={`border-2 border-white px-2 py-0.5 font-pixel text-[8px] ${route.color}`}>
            {route.label}
          </span>
          <StreetSign tone="dark">
            MISSION #{String(quest.number).padStart(3, "0")}
          </StreetSign>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
          ⏱ {quest.duration}
        </span>
      </div>

      <h1 className="mt-3 font-display text-4xl leading-none md:text-5xl">
        {quest.title}
      </h1>

      <div className="mt-6 border-4 border-asphalt bg-taxi p-5 shadow-[4px_4px_0_#172923]">
        <p className="font-pixel text-[8px]">YOUR MISSION</p>
        <p className="mt-2 text-lg leading-relaxed text-asphalt">{quest.mission}</p>
      </div>

      <div className="mt-6">
        <p className="label-caps mb-3">Rules</p>
        <ol className="space-y-3">
          {quest.rules.map((rule, i) => (
            <li key={rule} className="flex gap-3 border-2 border-asphalt/15 bg-white px-3 py-2 text-asphalt/80">
              <span className="font-pixel text-[10px] text-traffic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {quest.tags.map((tag) => (
          <span key={tag} className="stamp-chip">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 border-4 border-asphalt bg-sign px-4 py-3 text-white shadow-[4px_4px_0_#172923]">
          <PixelIcon name="star" className="h-5 w-5 text-taxi" />
          <span className="font-display text-sm tracking-wide">MISSION ACCEPTED</span>
        </div>
        <SaveButton id={quest.id} type="quest" />
        <ShareButton title={quest.title} text={quest.mission} />
        <Link href="/surprise" className="btn-secondary">
          Or surprise me
        </Link>
      </div>
    </article>
  );
}
