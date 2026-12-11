import { StreetSign } from "./StreetSign";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "green" | "yellow" | "red" | "blue" | "dark";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "green",
}: SectionHeaderProps) {
  return (
    <div className="mb-6 md:mb-8">
      {eyebrow ? (
        <StreetSign tone={tone} className="mb-3">
          {eyebrow}
        </StreetSign>
      ) : null}
      <h2 className="font-display text-3xl leading-none text-asphalt md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-base text-asphalt/70">{description}</p>
      ) : null}
    </div>
  );
}
