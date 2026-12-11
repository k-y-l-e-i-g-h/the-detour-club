type RouteBadgeProps = {
  letter: string;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-sm",
  lg: "h-11 w-11 text-lg",
};

export function RouteBadge({
  letter,
  className = "bg-sign text-white",
  size = "md",
}: RouteBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white font-display shadow-[2px_2px_0_rgba(23,41,35,0.35)] ${sizes[size]} ${className}`}
    >
      {letter}
    </span>
  );
}
