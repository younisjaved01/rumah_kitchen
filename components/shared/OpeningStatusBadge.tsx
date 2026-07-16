"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { openingHours } from "@/data/business";
import { getOpenStatus } from "@/lib/utils/opening-hours";
import { cn } from "@/lib/utils/cn";

/**
 * Computes the live open/closed status using the explicit Alice Springs
 * (Australia/Darwin) timezone, so it's correct regardless of server locale.
 * Refreshes every minute to stay accurate across an open/close boundary.
 */
export function OpeningStatusBadge({ className }: { className?: string }) {
  const [status, setStatus] = useState(() => getOpenStatus(openingHours));

  useEffect(() => {
    const interval = setInterval(() => setStatus(getOpenStatus(openingHours)), 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold",
        status.isOpen ? "bg-leaf/15 text-leaf-dark" : "bg-charcoal/10 text-charcoal-soft",
        className
      )}
    >
      <Clock size={15} aria-hidden />
      {status.label}
    </span>
  );
}
