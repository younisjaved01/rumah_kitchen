"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menuItems, menuCategories, PLACEHOLDER_NOTICE } from "@/data/menu";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MenuCard } from "@/components/menu/MenuCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const FILTERS = ["Featured", ...menuCategories] as const;

export function PopularDishes() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("Featured");

  const items = useMemo(() => {
    const pool = active === "Featured" ? menuItems.filter((item) => item.featured) : menuItems.filter((item) => item.category === active);
    return pool.slice(0, 6);
  }, [active]);

  return (
    <section className="bg-cream py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Popular Dishes"
            title="A Taste of What We Cook"
            description="A preview of the styles of dishes you'll find at Rumah Kitchen."
          />
        </div>

        <p className="mt-4 max-w-2xl text-xs text-charcoal-soft italic" role="note">
          {PLACEHOLDER_NOTICE}
        </p>

        <div className="mt-8 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={active === filter}
              className={cn(
                "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                active === filter
                  ? "bg-chilli text-cream"
                  : "bg-white text-charcoal-soft hover:bg-cream-dark"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {items.length === 0 ? (
          <p className="py-12 text-center text-charcoal-soft">
            No sample dishes in this category yet.
          </p>
        ) : null}

        <div className="mt-12 flex justify-center">
          <Button href="/menu" variant="outline" size="lg">
            View Full Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
