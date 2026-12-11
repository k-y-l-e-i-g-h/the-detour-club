import Image from "next/image";

type TornPhotoProps = {
  src: string;
  alt: string;
  className?: string;
  rotate?: number;
  priority?: boolean;
};

export function TornPhoto({
  src,
  alt,
  className = "",
  rotate = 0,
  priority = false,
}: TornPhotoProps) {
  return (
    <div
      className={`relative overflow-hidden bg-sand shadow-[4px_6px_0_rgba(37,43,41,0.12)] ${className}`}
      style={{
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        clipPath:
          "polygon(0% 2%, 3% 0%, 97% 1%, 100% 4%, 99% 96%, 97% 100%, 2% 98%, 0% 95%)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 90vw, 40vw"
        priority={priority}
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-ink/10" />
    </div>
  );
}
