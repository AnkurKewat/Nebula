"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MessageSquare, Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import type { NavItem } from "@/types/navigation";

import { useHash } from "@/hooks/use-hash";
import {
  navContainerVariants,
  navItemVariants,
  springDrawer,
  transitionOverlay,
} from "@/lib/motion";
import { useChatHistory } from "@/hooks/use-chat-history";
import { cn } from "@/utils/cn";

export interface SidebarProps {
  items: readonly NavItem[];
  sectionLabel?: string;
  sectionTitle?: string;
  footer?: ReactNode | null;
  onNavigate?: () => void;
  className?: string;
}

function DefaultSidebarFooter() {
  return (
    <div className="mt-auto space-y-2 rounded-xl border border-white/[0.08] bg-white/[0.01] p-3.5 shadow-[0_1px_0_rgba(255,255,255,0.02)_inset] transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.03]">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted/60">
        Model routing
      </p>
      <div className="flex items-center justify-between text-xs text-foreground">
        <span className="text-muted/80">Latency-aware</span>
        <div className="flex items-center gap-1.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-medium text-emerald-400/90">
            Live
          </span>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  items,
  sectionLabel = "Workspace",
  sectionTitle = "Nebula Core",
  footer,
  onNavigate,
  className,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const hash = useHash();

  const { conversations, currentId, selectConversation, deleteConversation, createConversation } = useChatHistory();

  const showFooter = footer !== null;
  const footerContent =
    footer === undefined ? <DefaultSidebarFooter /> : footer;

  return (
    <aside className={cn("flex h-full flex-col overflow-hidden px-3 py-5", className)}>
      <div className="px-3 pb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted/90">
          {sectionLabel}
        </p>
        <p className="mt-1.5 text-[15px] font-semibold tracking-tight text-foreground">
          {sectionTitle}
        </p>
      </div>
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-1 scrollbar-hide">
        <motion.nav
          aria-label="Primary"
          className="space-y-1"
          variants={navContainerVariants}
          initial="hidden"
          animate="show"
        >
          {items.map((item) => {
            const Icon = item.icon;
            const [base, fragment] = item.href.split("#");
            const hashTarget = fragment ? `#${fragment}` : "";
            const hasFragment = Boolean(fragment);
            const normalizedHash = hash || "";
            const active =
              pathname === base &&
              (hasFragment
                ? normalizedHash === hashTarget
                : normalizedHash === "" || normalizedHash === "#");
            return (
              <motion.span key={item.href} variants={navItemVariants} className="block">
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "group/nav relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-[background-color,box-shadow,color,transform] duration-300 [transition-timing-function:var(--ease-premium)]",
                    active
                      ? "bg-white/[0.06] text-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_32px_rgba(0,0,0,0.5)]"
                      : "text-muted hover:bg-white/[0.04] hover:text-foreground",
                  )}
                >
                {active ? (
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/[0.06] to-transparent" />
                ) : null}
                <span
                  className={cn(
                    "relative flex size-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-muted transition-[border-color,box-shadow,color,transform] duration-300 [transition-timing-function:var(--ease-premium)] group-hover/nav:scale-[1.02]",
                    active &&
                      "border-white/[0.2] text-foreground shadow-[0_0_20px_rgba(255,255,255,0.05)]",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="relative flex min-w-0 flex-col">
                  <span className="font-medium tracking-tight">{item.label}</span>
                  {item.description ? (
                    <span className="truncate text-xs text-muted/90">
                      {item.description}
                    </span>
                  ) : null}
                </span>
                </Link>
              </motion.span>
            );
          })}
        </motion.nav>
        
        <div className="mt-8 px-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted/90">
              Recent Chats
            </p>
            <button 
              onClick={() => {
                 createConversation([], "New Conversation");
                 router.push("/chat");
                 if (onNavigate) onNavigate();
              }}
              className="text-muted transition-colors hover:text-foreground"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <div className="mt-3 flex max-h-[40vh] flex-col gap-1 overflow-y-auto pr-1">
            {conversations.map((c) => {
               const active = currentId === c.id && pathname.startsWith("/chat");
               return (
                 <div key={c.id} className="group relative">
                   <button
                     onClick={() => {
                       selectConversation(c.id);
                       router.push("/chat");
                       if (onNavigate) onNavigate();
                     }}
                     className={cn(
                       "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-[background-color,color] duration-200",
                       active
                         ? "bg-white/[0.09] text-foreground"
                         : "text-muted hover:bg-white/[0.04] hover:text-foreground",
                     )}
                   >
                     <MessageSquare className="size-3.5 shrink-0 opacity-70" />
                     <span className="truncate text-[13.5px]">{c.title}</span>
                   </button>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       deleteConversation(c.id);
                     }}
                     className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted/40 opacity-0 transition-all hover:bg-white/10 hover:text-red-400 group-hover:opacity-100"
                     aria-label="Delete chat"
                   >
                     <Trash2 className="size-3.5" />
                   </button>
                 </div>
               );
            })}
          </div>
        </div>
      </div>

      {showFooter ? (
        <div className="mt-auto px-1 pt-6">
          {footerContent}
        </div>
      ) : null}
    </aside>
  );
}

export interface MobileSidebarDrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function MobileSidebarDrawer({
  open,
  onClose,
  children,
}: MobileSidebarDrawerProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transitionOverlay}
        >
          <motion.button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transitionOverlay}
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={springDrawer}
            className="relative flex h-full w-[290px] max-w-[85vw] flex-col border-r border-white/[0.06] bg-canvas-muted/95 shadow-[var(--shadow-chrome)] backdrop-blur-2xl"
          >
            <motion.div
              className="flex min-h-0 flex-1 flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transitionOverlay, delay: 0.06 }}
            >
              {children}
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
