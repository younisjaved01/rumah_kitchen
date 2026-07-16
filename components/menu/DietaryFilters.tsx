"use client";

import { Leaf, Sprout, WheatOff } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export type DietaryFilterState = {
  vegetarian: boolean;
  vegan: boolean;
  glutenFree: boolean;
};

const options: { key: keyof DietaryFilterState; label: string; icon: typeof Leaf }[] = [
  { key: "vegetarian", label: "Vegetarian", icon: Leaf },
  { key: "vegan", label: "Vegan", icon: Sprout },
  { key: "glutenFree", label: "Gluten-free", icon: WheatOff },
];

export function DietaryFilters({
  value,
  onChange,
}: {
  value: DietaryFilterState;
  onChange: (value: DietaryFilterState) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Dietary filters">
      {options.map(({ key, label, icon: Icon }) => {
        const isActive = value[key];
        return (
          <button
            key={key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange({ ...value, [key]: !isActive })}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
              isActive
                ? "border-leaf bg-leaf/10 text-leaf-dark"
                : "border-charcoal/10 bg-white text-charcoal-soft hover:border-leaf/40"
            )}
          >
            <Icon size={14} aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}
