type StampLabelProps = {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  variant?: "ink" | "forest" | "coral" | "mustard";
};

const variants = {
  ink: "border-ink text-ink",
  forest: "border-forest text-forest",
  coral: "border-coral text-coral",
  mustard: "border-mustard text-ink",
};

export function StampLabel({
  children,
  className = "",
  rotate = -3,
  variant = "ink",
}: StampLabelProps) {
  return (
    <span
      className={`inline-block border-2 border-dashed px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] ${variants[variant]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
