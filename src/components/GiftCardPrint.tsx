import Image from "next/image";
import { StampLabel } from "@/components/collage/StampLabel";

type GiftCardPrintProps = {
  qrDataUrl: string;
  siteUrl: string;
  passwordHint: string;
};

export function GiftCardPrint({
  qrDataUrl,
  siteUrl,
  passwordHint,
}: GiftCardPrintProps) {
  return (
    <div className="gift-card relative mx-auto overflow-hidden border-2 border-ink bg-paper text-ink shadow-[10px_12px_0_rgba(37,43,41,0.18)]">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rotate-12 bg-coral/20" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-40 -rotate-6 bg-forest/15" />

      <div className="relative grid gap-6 p-6 sm:grid-cols-[1.1fr_0.9fr] sm:p-8">
        <div>
          <StampLabel variant="forest" rotate={-3}>
            A little gift
          </StampLabel>
          <h1 className="mt-4 font-serif text-4xl leading-none tracking-tight sm:text-5xl">
            the detour club.
          </h1>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-forest">
            Take the long way. Find the good stuff.
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/75">
            A curated NYC discovery guide for when nobody knows where to go —
            plus side quests for when you want the night to get interesting.
          </p>
          <ol className="mt-5 space-y-1.5 text-sm text-ink/80">
            <li>1. Scan the code</li>
            <li>2. Enter the password</li>
            <li>3. Ask: what&apos;s the move?</li>
          </ol>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div className="border-4 border-ink bg-white p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrDataUrl}
              alt="QR code linking to The Detour Club"
              width={180}
              height={180}
              className="h-[180px] w-[180px]"
            />
          </div>
          <p className="break-all text-[10px] text-ink/50">{siteUrl}</p>
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/25 bg-sand/50 px-6 py-4 sm:px-8">
        <div>
          <p className="label-caps text-ink/50">Password</p>
          <p className="font-serif text-2xl tracking-wide">{passwordHint}</p>
        </div>
        <div className="relative h-14 w-20 overflow-hidden opacity-80">
          <Image
            src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=200&q=60"
            alt=""
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
      </div>
    </div>
  );
}
