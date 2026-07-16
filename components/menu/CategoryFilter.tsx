"use client";

import { cn } from "@/lib/utils/cn";

export function CategoryFilter({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}) {
  return (
    <div className="sticky top-[4.5rem] z-20 -mx-5 border-b border-charcoal/10 bg-cream/95 px-5 py-3 backdrop-blur-sm sm:mx-0 sm:rounded-full sm:border sm:px-2 sm:py-2 sm:shadow-[var(--shadow-warm)]">
      <div
        className="flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center"
        role="group"
        aria-label="Menu categories"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => onChange(category)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              active === category
                ? "bg-chilli text-cream"
                : "text-charcoal-soft hover:bg-cream-dark"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
