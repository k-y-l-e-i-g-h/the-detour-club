import type { Metadata } from "next";
import {
  Archivo_Black,
  DM_Sans,
  Press_Start_2P,
  Space_Mono,
} from "next/font/google";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const archivo = Archivo_Black({
  variable: "--font-archivo",
  weight: "400",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-pixel",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Detour Club · NYC",
  description:
    "A playful NYC discovery game. Find somewhere worth going — then take the scenic route.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${archivo.variable} ${spaceMono.variable} ${pressStart.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="print:hidden border-t-4 border-asphalt bg-asphalt px-4 py-10 text-concrete md:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
            <p className="font-display text-2xl tracking-wide text-taxi">
              THE DETOUR CLUB
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-concrete/70">
              Take the long way. Find the good stuff. · NYC
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="route-badge bg-sign text-white">1</span>
              <span className="route-badge bg-subway text-white">2</span>
              <span className="route-badge bg-traffic text-white">3</span>
              <span className="route-badge bg-taxi text-asphalt">4</span>
              <span className="ml-2 font-mono text-[10px] text-concrete/50">
                ALL TRAINS LOCAL
              </span>
            </div>
            <Link
              href="/gift-card"
              className="mt-2 font-mono text-xs uppercase tracking-widest text-taxi underline underline-offset-4"
            >
              Print gift card →
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
