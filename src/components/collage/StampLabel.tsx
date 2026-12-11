import { StreetSign } from "@/components/arcade/StreetSign";

type StampLabelProps = {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  variant?: "ink" | "forest" | "coral" | "mustard";
};

const map = {
  ink: "dark",
  forest: "green",
  coral: "red",
  mustard: "yellow",
} as const;

/** @deprecated Prefer StreetSign — kept as a thin alias for older call sites */
export function StampLabel({
  children,
  className = "",
  rotate = 0,
  variant = "ink",
}: StampLabelProps) {
  return (
    <StreetSign
      tone={map[variant]}
      className={className}
      // rotate ignored in new system; kept for API compat
    >
      <span style={rotate ? { display: "inline-block", transform: `rotate(${rotate}deg)` } : undefined}>
        {children}
      </span>
    </StreetSign>
  );
}
