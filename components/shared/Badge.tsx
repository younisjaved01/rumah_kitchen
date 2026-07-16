import { cn } from "@/lib/utils/cn";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "chilli" | "turmeric" | "leaf" | "charcoal";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-cream-dark text-charcoal-soft",
    chilli: "bg-chilli text-cream",
    turmeric: "bg-turmeric text-charcoal",
    leaf: "bg-leaf text-cream",
    charcoal: "bg-charcoal text-cream",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
