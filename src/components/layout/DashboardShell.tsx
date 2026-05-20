"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-neutral-800 bg-neutral-950/95 px-4 backdrop-blur-xl lg:hidden">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 min-w-0"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white">
            <Sparkles className="h-3.5 w-3.5 text-black" />
          </div>
          <span className="truncate font-semibold text-white text-sm">
            Jetro AI
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Sidebar: fixed drawer (mobile) + fixed rail (desktop); main scrolls independently */}
      <div className="min-h-screen pt-14 lg:pt-0">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="min-h-screen min-w-0 px-4 py-4 sm:px-6 sm:py-6 lg:ml-64 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
