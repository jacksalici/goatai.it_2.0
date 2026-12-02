import Link from "next/link";

import { cn } from "@/lib/utils";

/*
 * The official artwork from the Brand Guidelines, outlined to curves:
 * public/brand/goatai-logo.svg (primary lockup) and goatai-pictogram.svg.
 * Both are drawn as CSS masks, so they take the current text color: keep that
 * Ink or Paper, never an accent.
 */

/** The pictogram alone: use it below the lockup's 120 px minimum width. */
export function Pictogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block aspect-[182.116/163.824] bg-current mask-[url(/brand/goatai-pictogram.svg)] mask-contain mask-center mask-no-repeat",
        className,
      )}
    />
  );
}

/** The primary lockup (pictogram + custom-kerned wordmark), linked to the home page. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="GoatAI home" className={cn("inline-flex", className)}>
      <span
        aria-hidden="true"
        className="block h-7 aspect-[438.392/96.06] bg-current mask-[url(/brand/goatai-logo.svg)] mask-contain mask-center mask-no-repeat sm:h-8"
      />
    </Link>
  );
}
