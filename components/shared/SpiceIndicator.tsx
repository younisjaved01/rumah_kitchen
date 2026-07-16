import { Flame } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const LABELS = ["Not spicy", "Mild", "Medium", "Hot"];

export function SpiceIndicator({ level }: { level: 0 | 1 | 2 | 3 }) {
  if (level === 0) return null;

  return (
    <span
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={`Spice level: ${LABELS[level]}`}
      title={LABELS[level]}
    >
      {[1, 2, 3].map((step) => (
        <Flame
          key={step}
          size={14}
          className={cn(step <= level ? "fill-chilli text-chilli" : "text-charcoal/15")}
          aria-hidden
        />
      ))}
    </span>
  );
}
