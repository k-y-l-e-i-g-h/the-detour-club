import QRCode from "qrcode";

export async function generateSiteQrDataUrl(siteUrl: string): Promise<string> {
  return QRCode.toDataURL(siteUrl, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 280,
    color: {
      dark: "#252B29",
      light: "#FFFFFF",
    },
  });
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000"
  );
}
