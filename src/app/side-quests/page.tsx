import { QuestCard } from "@/components/QuestCard";
import { StampLabel } from "@/components/collage/StampLabel";
import { quests } from "@/data";
import { QUEST_TYPE_LABELS, type QuestType } from "@/lib/types";

export default function SideQuestsPage() {
  const types = Object.keys(QUEST_TYPE_LABELS) as QuestType[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <StampLabel variant="coral" rotate={-2}>
        Side quests
      </StampLabel>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">
        Turn an outing into an adventure
      </h1>
      <p className="mt-3 max-w-xl text-ink/70">
        Actionable missions — not just funny prompts. Pick one, accept it, go.
      </p>

      <div className="mt-10 space-y-12">
        {types.map((type) => {
          const group = quests.filter((q) => q.type === type);
          if (group.length === 0) return null;
          return (
            <section key={type}>
              <h2 className="mb-4 font-serif text-2xl text-ink">
                {QUEST_TYPE_LABELS[type]}
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {group.map((quest, i) => (
                  <QuestCard
                    key={quest.id}
                    quest={quest}
                    rotate={i % 2 === 0 ? -0.6 : 0.6}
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
