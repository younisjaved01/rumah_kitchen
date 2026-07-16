"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { menuItems, menuCategories, PLACEHOLDER_NOTICE } from "@/data/menu";
import { business } from "@/data/business";
import { MenuSearch } from "@/components/menu/MenuSearch";
import { CategoryFilter } from "@/components/menu/CategoryFilter";
import { DietaryFilters, type DietaryFilterState } from "@/components/menu/DietaryFilters";
import { MenuGrid } from "@/components/menu/MenuGrid";
import { Button } from "@/components/ui/Button";

const CATEGORY_TABS = ["All", "Featured", ...menuCategories];

export function MenuBrowser() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [dietary, setDietary] = useState<DietaryFilterState>({
    vegetarian: false,
    vegan: false,
    glutenFree: false,
  });

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return menuItems.filter((item) => {
      if (category === "Featured" && !item.featured) return false;
      if (category !== "All" && category !== "Featured" && item.category !== category) return false;
      if (dietary.vegetarian && !item.vegetarian) return false;
      if (dietary.vegan && !item.vegan) return false;
      if (dietary.glutenFree && !item.glutenFree) return false;
      if (query) {
        const haystack = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [category, search, dietary]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <MenuSearch value={search} onChange={setSearch} />
        </div>
        <DietaryFilters value={dietary} onChange={setDietary} />
      </div>

      <p className="mt-4 text-xs text-charcoal-soft italic" role="note">
        {PLACEHOLDER_NOTICE}
      </p>

      <div className="mt-6">
        <CategoryFilter categories={CATEGORY_TABS} active={category} onChange={setCategory} />
      </div>

      <div className="mt-8" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${search}-${JSON.stringify(dietary)}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <MenuGrid items={filteredItems} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-14 flex flex-col items-center gap-3 rounded-[var(--radius-card)] bg-charcoal px-8 py-10 text-center text-cream">
        <p className="font-display text-xl">Ready to order?</p>
        <p className="max-w-md text-sm text-cream/75">
          Call ahead to place your order for pickup, or visit us in-store at
          Yeperenye Shopping Centre.
        </p>
        <Button href={business.phone.href} variant="secondary" icon={<Phone size={16} aria-hidden />} className="mt-2">
          Call to Order · {business.phone.display}
        </Button>
      </div>
    </div>
  );
}
