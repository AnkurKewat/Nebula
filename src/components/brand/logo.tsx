import Link from "next/link";

import { cn } from "@/utils/cn";

type LogoProps = {
  className?: string;
  withText?: boolean;
};

export function Logo({ className, withText = true }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl outline-none transition-opacity duration-300 [transition-timing-function:var(--ease-premium)] hover:opacity-95 focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
        className,
      )}
      aria-label="Nebula home"
    >
      <span className="relative flex size-9 items-center justify-center rounded-xl bg-black shadow-[0_4px_16px_rgba(255,255,255,0.05),0_1px_0_rgba(255,255,255,0.04)_inset] ring-1 ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:border-white/20 group-hover:shadow-[0_8px_24px_rgba(255,255,255,0.08)]">
        <span className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/[0.05] via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="relative text-[11px] font-bold tracking-tight text-white/90">
          NX
        </span>
      </span>
      {withText ? (
        <span className="flex flex-col leading-tight">
          <span className="text-[15px] font-bold tracking-tight text-white group-hover:text-neutral-200">
            Nebula
          </span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-muted/50">
            Workspace
          </span>
        </span>
      ) : null}
    </Link>
  );
}
