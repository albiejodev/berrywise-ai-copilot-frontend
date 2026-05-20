"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#features", label: "Features" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-800/50 glass">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 min-w-0"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white">
            <Sparkles className="h-3.5 w-3.5 text-black" />
          </div>
          <span className="font-semibold text-white text-sm sm:text-base truncate">
            Jetro AI
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link href="/dashboard" className="hidden sm:block">
            <Button size="sm">Get Started</Button>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 text-neutral-300 hover:bg-neutral-900 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-neutral-800/50 bg-neutral-950/98 backdrop-blur-xl transition-all duration-300 md:hidden",
          menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 border-t-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            onClick={() => setMenuOpen(false)}
            className="mt-1"
          >
            <Button size="sm" className="w-full sm:hidden">
              Get Started
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
