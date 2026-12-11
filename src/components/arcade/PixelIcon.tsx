type PixelIconProps = {
  name: "pizza" | "coffee" | "moon" | "bag" | "art" | "tree" | "star" | "taxi" | "arrow";
  className?: string;
};

/** Tiny CSS-pixel style icons — no image assets required */
export function PixelIcon({ name, className = "h-8 w-8" }: PixelIconProps) {
  const paths: Record<PixelIconProps["name"], string> = {
    pizza:
      "M2 14 L14 2 L14 14 Z M6 8 h1 v1 H6 Z M9 6 h1 v1 H9 Z M10 10 h1 v1 h-1 Z",
    coffee:
      "M3 4 h8 v1 H3 Z M4 5 h6 v6 H4 Z M10 6 h2 v3 h-2 Z M5 12 h4 v1 H5 Z",
    moon: "M10 2 A6 6 0 1 0 10 14 A4.5 4.5 0 1 1 10 2 Z",
    bag: "M5 3 h6 v1 H5 Z M4 4 h8 v9 H4 Z M6 6 h1 v2 H6 Z M9 6 h1 v2 H9 Z",
    art: "M3 3 h10 v10 H3 Z M5 5 h2 v2 H5 Z M9 5 h2 v2 H9 Z M5 9 h6 v2 H5 Z",
    tree: "M7 2 h2 v2 H7 Z M5 4 h6 v2 H5 Z M4 6 h8 v2 H4 Z M7 8 h2 v6 H7 Z M5 13 h6 v1 H5 Z",
    star: "M7 1 h2 v2 H7 Z M5 3 h6 v2 H5 Z M3 5 h10 v2 H3 Z M5 7 h6 v2 H5 Z M6 9 h4 v2 H6 Z M7 11 h2 v3 H7 Z",
    taxi: "M3 6 h10 v1 H3 Z M2 7 h12 v4 H2 Z M4 8 h2 v2 H4 Z M10 8 h2 v2 h-2 Z M3 11 h2 v2 H3 Z M11 11 h2 v2 h-2 Z",
    arrow: "M2 7 h8 v2 H2 Z M8 4 h2 v8 H8 Z M10 5 h2 v6 h-2 Z M12 6 h2 v4 h-2 Z",
  };

  return (
    <svg
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      aria-hidden
      style={{ imageRendering: "pixelated" }}
    >
      <path d={paths[name]} fill="currentColor" />
    </svg>
  );
}
