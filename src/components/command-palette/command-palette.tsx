"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { paletteNav } from "@/lib/navigation";
import {
  transitionModalPanel,
  transitionOverlay,
} from "@/lib/motion";
import { useCommandPalette } from "@/components/providers/command-palette-provider";
import { Input } from "@/components/ui/input";
import { cn } from "@/utils/cn";

const paletteItems = paletteNav;

export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const titleId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return paletteItems;
    return paletteItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      const id = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[min(18vh,168px)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transitionOverlay}
        >
          <button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 bg-black/68 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.988 }}
            transition={transitionModalPanel}
            className="glass-panel-strong relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.09] shadow-[var(--shadow-float-hover)]"
          >
            <div className="border-b border-white/[0.06] px-4 py-4 sm:px-5">
              <p id={titleId} className="sr-only">
                Command palette
              </p>
              <Input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to page, search actions…"
                aria-label="Command palette search"
                className="h-11 border-white/[0.08] bg-white/[0.04]"
              />
              <p className="mt-3 text-[13px] text-muted/90">
                Pro tip: press{" "}
                <kbd className="rounded-lg border border-white/[0.1] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-foreground shadow-[0_1px_0_rgba(255,255,255,0.05)_inset]">
                  ⌘K
                </kbd>{" "}
                anytime.
              </p>
            </div>
            <div className="max-h-[min(52vh,420px)] overflow-y-auto p-2 sm:p-2.5">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted/90">
                  No matches. Try a different keyword.
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={`${item.href}-${item.label}`}>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            router.push(item.href);
                          }}
                          className={cn(
                            "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-[background-color,transform,box-shadow] duration-300 [transition-timing-function:var(--ease-premium)]",
                            "hover:bg-white/[0.07] hover:shadow-[0_4px_20px_rgba(2,6,23,0.2)] active:scale-[0.99]",
                            "focus-visible:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/45",
                          )}
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-muted transition-[border-color,transform] duration-300 group-hover:border-white/[0.12] group-hover:scale-[1.02]">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span className="text-sm font-medium tracking-tight text-foreground">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="text-[13px] text-muted/90">
                                {item.description}
                              </span>
                            ) : null}
                          </span>
                          {item.shortcut ? (
                            <span className="hidden shrink-0 text-[11px] text-muted/80 sm:inline">
                              {item.shortcut}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
