"use client";

import { Search, X } from "lucide-react";

export function MenuSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <Search
        size={18}
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-charcoal-soft/60"
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search the menu…"
        aria-label="Search the menu"
        className="w-full rounded-full border border-charcoal/10 bg-white py-3 pr-10 pl-11 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus-visible:outline-3 focus-visible:outline-turmeric"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-charcoal-soft hover:text-charcoal"
        >
          <X size={16} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
