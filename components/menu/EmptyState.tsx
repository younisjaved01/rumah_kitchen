import { SearchX } from "lucide-react";

export function EmptyState({
  title = "No dishes found",
  description = "Try a different search term or clear your filters.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[var(--radius-card)] bg-white px-8 py-16 text-center">
      <SearchX size={32} className="text-charcoal-soft/50" aria-hidden />
      <p className="font-display text-xl text-charcoal">{title}</p>
      <p className="text-sm text-charcoal-soft">{description}</p>
    </div>
  );
}
