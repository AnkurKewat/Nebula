"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useCommandPalette } from "@/components/providers/command-palette-provider";
import { Button, buttonStyles } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const links = [
  { label: "Product", href: "/dashboard" },
  { label: "Chat", href: "/chat" },
  { label: "Docs", href: "/dashboard#analytics" },
];

export function MarketingHeader() {
  const pathname = usePathname();
  const { setOpen } = useCommandPalette();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-canvas/72 shadow-[0_1px_0_rgba(255,255,255,0.03)_inset] backdrop-blur-2xl transition-[background-color,box-shadow] duration-500 [transition-timing-function:var(--ease-premium)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-7 lg:px-10">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight text-foreground outline-none transition-opacity duration-300 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-indigo-400/55 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          Nebula
        </Link>
        <nav
          aria-label="Marketing"
          className="hidden items-center gap-0.5 md:flex"
        >
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.href.includes("#") &&
                pathname === link.href.split("#")[0]);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-[13px] text-muted/95 transition-[background-color,color,transform] duration-300 [transition-timing-function:var(--ease-premium)] hover:bg-white/[0.06] hover:text-foreground",
                  active && "bg-white/[0.06] text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => setOpen(true)}
          >
            Quick find
            <kbd className="ml-2 hidden rounded-lg border border-white/[0.08] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-muted shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] lg:inline">
              ⌘K
            </kbd>
          </Button>
          <Link
            href="/dashboard"
            className={buttonStyles({
              variant: "secondary",
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            Launch app
          </Link>
          <Link
            href="/chat"
            className={buttonStyles({
              variant: "primary",
              size: "sm",
            })}
          >
            Try chat
          </Link>
        </div>
      </div>
    </header>
  );
}
