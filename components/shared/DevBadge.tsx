/**
 * Visible only in development builds, to flag placeholder/sample content
 * that must be replaced with confirmed data before launch. Renders nothing
 * in production.
 */
export function DevBadge({ label = "Sample data" }: { label?: string }) {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <span className="absolute top-3 left-3 z-10 rounded-full border border-dashed border-charcoal/40 bg-cream/90 px-2.5 py-1 text-[10px] font-bold tracking-wide text-charcoal-soft uppercase backdrop-blur-sm">
      {label}
    </span>
  );
}
