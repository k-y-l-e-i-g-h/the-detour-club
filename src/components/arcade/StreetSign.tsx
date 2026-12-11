type StreetSignProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "green" | "yellow" | "red" | "blue" | "dark";
};

const tones = {
  green: "bg-sign text-white border-white outline-sign",
  yellow: "bg-taxi text-asphalt border-asphalt outline-transparent",
  red: "bg-traffic text-white border-white outline-traffic",
  blue: "bg-subway text-white border-white outline-subway",
  dark: "bg-asphalt text-taxi border-taxi outline-asphalt",
};

export function StreetSign({
  children,
  className = "",
  tone = "green",
}: StreetSignProps) {
  return (
    <span
      className={`inline-flex items-center border-2 px-2.5 py-1 font-display text-[11px] uppercase tracking-wider outline outline-2 ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
