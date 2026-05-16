"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useState } from "react";

import { Logo } from "@/components/brand/logo";
import { Navbar } from "@/components/navbar/navbar";
import {
  MobileSidebarDrawer,
  Sidebar,
} from "@/components/sidebar/sidebar";
import { EASE_PREMIUM } from "@/lib/motion";
import { primaryNav } from "@/lib/navigation";
import { cn } from "@/utils/cn";

export interface DashboardShellProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  /** Chat: main content sits flush under navbar with a shared color ramp. */
  mergeNavbar?: boolean;
}

export function DashboardShell({
  children,
  title,
  subtitle,
  mergeNavbar = false,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setDesktopCollapsed((prev) => !prev);
    } else {
      setMobileOpen(true);
    }
  };

  return (
    <div className="relative flex min-h-dvh bg-canvas text-foreground">
      <div className="pointer-events-none fixed inset-0 mesh-gradient opacity-[0.88]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-12%,rgba(99,102,241,0.09),transparent_55%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(255,255,255,0.04),transparent_38%)]" />
      <div className="relative z-10 flex w-full">
        <AnimatePresence initial={false}>
          {!desktopCollapsed ? (
            <motion.div
              className="sticky top-0 hidden h-dvh shrink-0 md:block"
              initial={reduceMotion ? false : { opacity: 0, width: 0, x: -20 }}
              animate={{ opacity: 1, width: 280, x: 0 }}
              exit={{ opacity: 0, width: 0, x: -20 }}
              transition={{ duration: 0.42, ease: EASE_PREMIUM }}
            >
              <div className="flex h-full w-[280px] flex-col gap-5 p-5">
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, ease: EASE_PREMIUM, delay: 0.04 }}
                >
                  <Logo />
                </motion.div>
                <motion.div
                  className="glass-panel-strong min-h-0 flex-1 overflow-hidden rounded-2xl border border-white/[0.07] shadow-[var(--shadow-float)] transition-[box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-premium)] hover:border-white/[0.1] hover:shadow-[var(--shadow-float-hover)]"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.992 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: EASE_PREMIUM, delay: 0.07 }}
                >
                  <div className="h-full overflow-y-auto">
                    <Sidebar
                      items={primaryNav}
                      className="h-full border-r border-white/[0.05]"
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <MobileSidebarDrawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
        >
          <Sidebar
            items={primaryNav}
            onNavigate={() => setMobileOpen(false)}
          />
        </MobileSidebarDrawer>
        <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
          <Navbar
            onOpenSidebar={handleToggleSidebar}
            title={title}
            subtitle={subtitle}
            mergeWithBelow={mergeNavbar}
          />
          <main
            id="main"
            className={cn(
              "relative flex-1 px-4 sm:px-6 lg:px-10",
              mergeNavbar
                ? "bg-gradient-to-b from-[rgba(8,15,26,0.92)] via-[rgba(8,15,26,0.75)] to-[rgba(3,7,18,0.35)] pb-12 pt-4 sm:pb-16 sm:pt-6"
                : "py-6 sm:py-10",
            )}
          >
            <div className="mx-auto w-full max-w-[1400px]">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
