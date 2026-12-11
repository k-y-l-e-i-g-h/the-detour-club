type TapeStripProps = {
  className?: string;
  rotate?: number;
  tone?: "sand" | "coral" | "mustard" | "forest";
};

const tones = {
  sand: "bg-sand/80",
  coral: "bg-coral/50",
  mustard: "bg-mustard/55",
  forest: "bg-forest/30",
};

export function TapeStrip({
  className = "",
  rotate = -8,
  tone = "sand",
}: TapeStripProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 h-5 w-16 mix-blend-multiply shadow-sm ${tones[tone]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    />
  );
}
