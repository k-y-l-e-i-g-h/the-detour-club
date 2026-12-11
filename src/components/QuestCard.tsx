import Image from "next/image";
import Link from "next/link";
import { PixelIcon } from "@/components/arcade/PixelIcon";
import { StreetSign } from "@/components/arcade/StreetSign";
import { QUEST_ROUTE } from "@/lib/theme";
import type { Quest } from "@/lib/types";

type QuestCardProps = {
  quest: Quest;
  rotate?: number;
};

export function QuestCard({ quest, rotate = 0 }: QuestCardProps) {
  const route = QUEST_ROUTE[quest.type];

  return (
    <Link
      href={`/side-quests/${quest.slug}`}
      className="group relative flex flex-col overflow-hidden border-4 border-asphalt bg-white shadow-[5px_5px_0_#E94B35] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#E94B35]"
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
        <div className="absolute inset-0 bg-gradient-to-t from-asphalt/70 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className={`border-2 border-white px-2 py-0.5 font-pixel text-[8px] ${route.color}`}>
            {route.label}
          </span>
          <StreetSign tone="dark">
            MISSION #{String(quest.number).padStart(3, "0")}
          </StreetSign>
        </div>
        <div className="absolute bottom-3 right-3 text-taxi">
          <PixelIcon name="star" className="h-7 w-7" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
          <span>⏱ {quest.duration}</span>
          <span className="text-traffic">ACCEPT?</span>
        </div>
        <h3 className="font-display text-xl leading-tight text-asphalt">
          {quest.title}
        </h3>
        <p className="line-clamp-2 text-sm text-asphalt/70">{quest.mission}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {quest.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-concrete px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-asphalt/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
