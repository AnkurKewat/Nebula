"use client";

import { Bell, Menu, Search, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { useCommandPalette } from "@/components/providers/command-palette-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/utils/cn";

export interface NavbarUser {
  name: string;
  plan: string;
}

export interface NavbarProps {
  title: string;
  subtitle?: string;
  onOpenSidebar: () => void;
  onOpenCommandPalette?: () => void;
  user?: NavbarUser;
  statusSlot?: ReactNode;
  trailingSlot?: ReactNode;
  className?: string;
  /** When true, navbar has no bottom rule and ends on the same tone as chat main for a continuous strip. */
  mergeWithBelow?: boolean;
}

export function Navbar({
  title,
  subtitle,
  onOpenSidebar,
  onOpenCommandPalette,
  user = { name: "Ankur", plan: "Pro workspace" },
  statusSlot,
  trailingSlot,
  className,
  mergeWithBelow = false,
}: NavbarProps) {
  const { setOpen } = useCommandPalette();
  const openPalette = onOpenCommandPalette ?? (() => setOpen(true));

  return (
    <header
      className={cn(
        "sticky top-0 z-30",
        mergeWithBelow
          ? "border-b-0 bg-gradient-to-b from-black/95 via-black/80 to-black/60 shadow-[0_1px_0_rgba(255,255,255,0.02)_inset]"
          : "border-b border-white/[0.08] bg-gradient-to-b from-black/95 via-black/80 to-black/95 shadow-[0_1px_0_rgba(255,255,255,0.02)_inset]",
        "backdrop-blur-xl backdrop-saturate-[1.1]",
        "transition-[border-color,box-shadow] duration-500 [transition-timing-function:var(--ease-premium)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Toggle navigation"
          onClick={onOpenSidebar}
        >
          <Menu className="size-4.5" />
        </Button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
              {title}
            </p>
            {statusSlot ?? (
              <span className="hidden items-center gap-1.5 text-[11px] font-medium tracking-wide text-emerald-200/90 xs:inline-flex">
                <Sparkles className="size-3.5 shrink-0 text-emerald-300/85" aria-hidden />
                <span className="hidden sm:inline">AI online</span>
              </span>
            )}
          </div>
          {subtitle ? (
            <p className="mt-0.5 truncate text-[12px] leading-snug text-muted/95 sm:text-[13px]">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="hidden w-full max-w-sm items-center gap-2 lg:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted/80" />
            <Input
              readOnly
              onFocus={openPalette}
              onClick={openPalette}
              placeholder="Search or jump…"
              aria-label="Open command palette"
              className="h-10 cursor-pointer border-0 bg-transparent pl-9 shadow-none ring-0 transition-colors hover:bg-white/[0.04] focus:border-0 focus:bg-white/[0.05] focus:shadow-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-indigo-400/35"
            />
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          {trailingSlot}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex text-muted hover:text-foreground"
            onClick={openPalette}
          >
            <Search className="size-4" />
            <span className="ml-1.5 hidden text-xs lg:inline">Palette</span>
            <kbd className="ml-1 hidden rounded-md px-1.5 py-0.5 font-mono text-[10px] text-muted/80 lg:inline">
              ⌘K
            </kbd>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 sm:size-10"
            aria-label="Notifications"
          >
            <Bell className="size-4" />
          </Button>
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              className="relative size-8 shrink-0 overflow-hidden rounded-full bg-neutral-900 ring-1 ring-white/10 sm:size-8.5"
              aria-hidden
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-neutral-800 to-neutral-700" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/5 backdrop-blur-[1px]" />
            </div>
            <div className="hidden text-left text-xs leading-tight sm:block">
              <p className="font-medium tracking-tight text-foreground">{user.name}</p>
              <p className="text-[11px] text-muted/60">{user.plan}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
