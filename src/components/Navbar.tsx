"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { RouteBadge } from "@/components/arcade/RouteBadge";
import { NAV_ROUTES } from "@/lib/theme";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname === "/login" || pathname === "/gift-card") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 print:hidden">
      <div className="bg-asphalt px-4 py-1.5 md:px-6">
        <p className="mx-auto flex max-w-6xl items-center justify-between font-mono text-[10px] uppercase tracking-widest text-concrete/70">
          <span>NYC · DETOUR SYSTEM</span>
          <span className="animate-blink text-taxi">● LIVE</span>
        </p>
      </div>
      <div className="border-b-4 border-asphalt bg-concrete/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link href="/" className="group min-w-0">
            <span className="block font-display text-lg leading-none tracking-wide text-sign md:text-2xl">
              THE DETOUR CLUB
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-asphalt/60">
              ← Take the long way
            </span>
          </Link>

          <nav className="hidden items-center gap-1.5 md:flex">
            {NAV_ROUTES.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 border-2 px-2.5 py-1.5 transition ${
                    active
                      ? "border-asphalt bg-white shadow-[2px_2px_0_#172923]"
                      : "border-transparent hover:border-asphalt/30"
                  }`}
                >
                  <RouteBadge
                    letter={link.code}
                    size="sm"
                    className={`${link.color} ${link.color.includes("text-") ? "" : "text-white"}`}
                  />
                  <span className="font-display text-[11px] tracking-wide text-asphalt">
                    {link.label}
                  </span>
                </Link>
              );
            })}
            <Link href="/surprise" className="btn-secondary !px-3 !py-2 !text-[11px]">
              ★ SURPRISE
            </Link>
          </nav>

          <button
            type="button"
            className="stamp-chip md:hidden"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "CLOSE" : "MENU ▾"}
          </button>
        </div>

        {open ? (
          <nav className="border-t-2 border-asphalt/15 bg-concrete px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ROUTES.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 border-2 border-asphalt/10 bg-white px-3 py-3"
                  onClick={() => setOpen(false)}
                >
                  <RouteBadge
                    letter={link.code}
                    className={`${link.color} ${link.color.includes("text-") ? "" : "text-white"}`}
                  />
                  <span className="font-display text-sm tracking-wide">
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link
                href="/surprise"
                className="btn-primary mt-1 text-center"
                onClick={() => setOpen(false)}
              >
                ★ Surprise Me →
              </Link>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
