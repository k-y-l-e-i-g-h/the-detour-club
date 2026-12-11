import { QuestCard } from "@/components/QuestCard";
import { StreetSign } from "@/components/arcade/StreetSign";
import { quests } from "@/data";
import { QUEST_TYPE_LABELS, type QuestType } from "@/lib/types";

export default function SideQuestsPage() {
  const types = Object.keys(QUEST_TYPE_LABELS) as QuestType[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StreetSign tone="red">ROUTE 3 · SIDE QUESTS</StreetSign>
      <h1 className="mt-3 font-display text-4xl leading-none md:text-5xl">
        TURN AN OUTING
        <br />
        INTO AN ADVENTURE
      </h1>
      <p className="mt-3 max-w-xl text-asphalt/70">
        Actionable missions — not just funny prompts. Pick one, accept it, go.
      </p>

      <div className="mt-10 space-y-12">
        {types.map((type) => {
          const group = quests.filter((q) => q.type === type);
          if (group.length === 0) return null;
          return (
            <section key={type}>
              <h2 className="mb-4 flex items-center gap-3 font-display text-2xl text-asphalt">
                <span className="font-pixel text-[9px] text-traffic">
                  {QUEST_TYPE_LABELS[type].toUpperCase()}
                </span>
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {group.map((quest, i) => (
                  <QuestCard
                    key={quest.id}
                    quest={quest}
                    rotate={i % 2 === 0 ? -0.4 : 0.4}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
