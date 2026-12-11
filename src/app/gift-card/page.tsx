import Link from "next/link";
import { GiftCardPrint } from "@/components/GiftCardPrint";
import { PrintButton } from "@/components/PrintButton";
import { StreetSign } from "@/components/arcade/StreetSign";
import { generateSiteQrDataUrl, getSiteUrl } from "@/lib/qr";

export default async function GiftCardPage() {
  const siteUrl = getSiteUrl();
  const qrDataUrl = await generateSiteQrDataUrl(siteUrl);
  const passwordHint = process.env.SITE_PASSWORD || "detour";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <div className="print-hidden mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <StreetSign tone="green">GIVER TOOLS</StreetSign>
          <h1 className="mt-3 font-display text-3xl leading-none">
            PRINTABLE GIFT CARD
          </h1>
          <p className="mt-2 text-sm text-asphalt/65">
            Print this page, trim if you like, tuck it in an envelope.
          </p>
        </div>
        <div className="flex gap-2">
          <PrintButton />
          <Link href="/" className="btn-secondary">
            Back to site
          </Link>
        </div>
      </div>

      <GiftCardPrint
        qrDataUrl={qrDataUrl}
        siteUrl={siteUrl}
        passwordHint={passwordHint}
      />

      <p className="print-hidden mt-6 text-center font-mono text-[10px] uppercase tracking-widest text-asphalt/50">
        Set NEXT_PUBLIC_SITE_URL for production QR · password from SITE_PASSWORD
      </p>
    </div>
  );
}
