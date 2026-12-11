import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StampLabel } from "@/components/collage/StampLabel";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { quests } from "@/data";
import { QUEST_TYPE_LABELS } from "@/lib/types";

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

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <Link
        href="/side-quests"
        className="text-sm font-semibold text-forest underline underline-offset-4"
      >
        ← All side quests
      </Link>

      <div className="relative mt-5 aspect-[16/9] overflow-hidden border-2 border-ink/15">
        <Image
          src={quest.imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <StampLabel variant="coral">
          Mission #{String(quest.number).padStart(3, "0")}
        </StampLabel>
        <span className="label-caps !inline">
          {QUEST_TYPE_LABELS[quest.type]} · {quest.duration}
        </span>
      </div>

      <h1 className="mt-3 font-serif text-4xl md:text-5xl">{quest.title}</h1>

      <div className="mt-6 border-2 border-dashed border-ink/20 bg-sand/30 p-5">
        <p className="label-caps">Your mission</p>
        <p className="mt-2 text-lg leading-relaxed text-ink/85">{quest.mission}</p>
      </div>

      <div className="mt-6">
        <p className="label-caps mb-3">Rules</p>
        <ol className="space-y-2">
          {quest.rules.map((rule, i) => (
            <li key={rule} className="flex gap-3 text-ink/80">
              <span className="font-serif text-xl text-coral">{i + 1}.</span>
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

      <div className="mt-8 flex flex-wrap gap-3">
        <SaveButton id={quest.id} type="quest" />
        <ShareButton title={quest.title} text={quest.mission} />
        <Link href="/surprise" className="btn-secondary">
          Or surprise me instead
        </Link>
      </div>
    </article>
  );
}
