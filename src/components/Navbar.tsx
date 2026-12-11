"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/explore", label: "Explore" },
  { href: "/plan", label: "Find a plan" },
  { href: "/side-quests", label: "Side Quests" },
  { href: "/saved", label: "Saved" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname === "/login" || pathname === "/gift-card") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="group">
          <span className="block font-serif text-xl tracking-tight text-ink md:text-2xl">
            the detour club.
          </span>
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-forest">
            Take the long way
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "text-forest underline decoration-coral decoration-2 underline-offset-4"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/surprise" className="btn-primary ml-2 !px-3 !py-2 !text-xs">
            Surprise me
          </Link>
        </nav>

        <button
          type="button"
          className="stamp-chip md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-ink/10 bg-paper px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-base text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/surprise"
              className="btn-primary mt-2 text-center"
              onClick={() => setOpen(false)}
            >
              Surprise me
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
