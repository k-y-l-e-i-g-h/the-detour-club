import Link from "next/link";
import { GiftCardPrint } from "@/components/GiftCardPrint";
import { PrintButton } from "@/components/PrintButton";
import { generateSiteQrDataUrl, getSiteUrl } from "@/lib/qr";

export default async function GiftCardPage() {
  const siteUrl = getSiteUrl();
  const qrDataUrl = await generateSiteQrDataUrl(siteUrl);
  const passwordHint = process.env.SITE_PASSWORD || "detour";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <div className="print-hidden mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="label-caps">Giver tools</p>
          <h1 className="font-serif text-3xl">Printable gift card</h1>
          <p className="mt-1 text-sm text-ink/65">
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

      <p className="print-hidden mt-6 text-center text-xs text-ink/50">
        Set <code className="bg-sand px-1">NEXT_PUBLIC_SITE_URL</code> to your
        live Vercel URL so the QR points at production. Password comes from{" "}
        <code className="bg-sand px-1">SITE_PASSWORD</code>.
      </p>
    </div>
  );
}
