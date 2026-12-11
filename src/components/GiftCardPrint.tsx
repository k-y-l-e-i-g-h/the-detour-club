import Image from "next/image";
import { StreetSign } from "@/components/arcade/StreetSign";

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
    <div className="gift-card relative mx-auto overflow-hidden border-4 border-asphalt bg-concrete text-asphalt shadow-[10px_10px_0_#087443]">
      <div className="bg-sign px-6 py-3 text-white sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-lg tracking-wide sm:text-xl">
            THE DETOUR CLUB
          </p>
          <StreetSign tone="yellow">A LITTLE GIFT</StreetSign>
        </div>
      </div>

      <div className="relative grid gap-6 p-6 sm:grid-cols-[1.1fr_0.9fr] sm:p-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
            Take the long way. Find the good stuff.
          </p>
          <h2 className="mt-3 font-display text-3xl leading-none sm:text-4xl">
            WHERE TO
            <br />
            NEXT?
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-asphalt/75">
            A curated NYC discovery game for when nobody knows where to go —
            plus side quests for when you want the night to get interesting.
          </p>
          <ol className="mt-5 space-y-1.5 font-mono text-xs uppercase tracking-wide text-asphalt/80">
            <li>1. Scan the code</li>
            <li>2. Enter the password</li>
            <li>3. Ask: where to next?</li>
          </ol>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div className="border-4 border-asphalt bg-white p-2 shadow-[4px_4px_0_#172923]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrDataUrl}
              alt="QR code linking to The Detour Club"
              width={180}
              height={180}
              className="h-[180px] w-[180px]"
            />
          </div>
          <p className="break-all font-mono text-[9px] text-asphalt/50">
            {siteUrl}
          </p>
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-3 border-t-4 border-asphalt bg-taxi px-6 py-4 sm:px-8">
        <div>
          <p className="font-pixel text-[8px] text-asphalt/60">PASSWORD</p>
          <p className="font-display text-2xl tracking-wide">{passwordHint}</p>
        </div>
        <div className="relative h-14 w-20 overflow-hidden border-2 border-asphalt">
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
