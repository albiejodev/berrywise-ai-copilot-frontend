"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Upload,
  MessageSquare,
  GitCompare,
  Download,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/uploads", label: "Uploads", icon: Upload },
  { href: "/dashboard/chat", label: "AI Chat", icon: MessageSquare },
  { href: "/dashboard/compare", label: "Compare", icon: GitCompare },
  { href: "/dashboard/export", label: "Export", icon: Download },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          aria-label="Close menu"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "flex w-64 flex-col border-r border-neutral-800 bg-neutral-950/95 backdrop-blur-xl",
          /* Mobile: off-canvas drawer below top bar */
          "fixed left-0 top-14 z-50 h-[calc(100dvh-3.5rem)] transition-transform duration-300 ease-in-out",
          /* Desktop: fixed full-height rail — stays put while main content scrolls */
          "lg:fixed lg:inset-y-0 lg:left-0 lg:top-0 lg:z-40 lg:h-dvh lg:max-h-dvh lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white">
              <Sparkles className="h-4 w-4 text-black" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">Jetro AI</p>
              <p className="text-xs text-neutral-500">Financial Copilot</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-900 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                  active
                    ? "bg-white text-black font-medium"
                    : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-neutral-800 p-4">
          <Link
            href="/"
            onClick={handleNavClick}
            className="block text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </aside>
    </>
  );
}
