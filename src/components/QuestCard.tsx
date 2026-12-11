import Image from "next/image";
import Link from "next/link";
import { StampLabel } from "@/components/collage/StampLabel";
import { QUEST_TYPE_LABELS, type Quest } from "@/lib/types";

type QuestCardProps = {
  quest: Quest;
  rotate?: number;
};

export function QuestCard({ quest, rotate = 0 }: QuestCardProps) {
  return (
    <Link
      href={`/side-quests/${quest.slug}`}
      className="group relative flex flex-col overflow-hidden border-2 border-ink/15 bg-paper shadow-[5px_6px_0_rgba(52,79,67,0.15)] transition hover:-translate-y-1"
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={quest.imageUrl}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
        <div className="absolute left-3 top-3">
          <StampLabel variant="coral" rotate={-2} className="bg-paper/95">
            Mission #{String(quest.number).padStart(3, "0")}
          </StampLabel>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-widest text-ink/50">
          <span>{QUEST_TYPE_LABELS[quest.type]}</span>
          <span>{quest.duration}</span>
        </div>
        <h3 className="font-serif text-2xl leading-tight text-ink">
          {quest.title}
        </h3>
        <p className="line-clamp-2 text-sm text-ink/70">{quest.mission}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {quest.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-sand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
