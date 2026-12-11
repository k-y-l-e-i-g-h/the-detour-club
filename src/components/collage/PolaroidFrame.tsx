import Image from "next/image";

type PolaroidFrameProps = {
  src: string;
  alt: string;
  caption?: string;
  rotate?: number;
  className?: string;
};

export function PolaroidFrame({
  src,
  alt,
  caption,
  rotate = -2,
  className = "",
}: PolaroidFrameProps) {
  return (
    <figure
      className={`bg-paper p-2 pb-8 shadow-[6px_8px_0_rgba(37,43,41,0.15)] ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 280px"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center font-serif text-sm italic text-ink/80">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
