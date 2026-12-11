import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Detour Club · NYC",
  description:
    "A curated NYC discovery guide. Find somewhere worth going — then take the scenic route.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="print:hidden border-t border-ink/10 px-4 py-8 text-center text-sm text-ink/50 md:px-6">
          <p className="font-serif text-lg text-ink/70">the detour club.</p>
          <p className="mt-1">Take the long way. Find the good stuff.</p>
          <p className="mt-3">
            <Link
              href="/gift-card"
              className="underline underline-offset-2 hover:text-forest"
            >
              Print gift card
            </Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
