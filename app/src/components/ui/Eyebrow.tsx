import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  light?: boolean;
  /** Accent tone for dark backgrounds where plain white reads too cold. */
  accent?: boolean;
  className?: string;
};

export function Eyebrow({
  children,
  light = false,
  accent = false,
  className,
}: EyebrowProps) {
  if (!children) return null;

  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-3 text-eyebrow font-semibold uppercase",
        light ? "text-white/80" : accent ? "text-accent" : "text-accent-strong",
        className,
      )}
    >
      <span className="h-[3px] w-7 shrink-0 rounded bg-accent" />
      {children}
    </p>
  );
}
