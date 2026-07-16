import type { MenuItem } from "@/data/menu";
import { MenuCard } from "@/components/menu/MenuCard";
import { EmptyState } from "@/components/menu/EmptyState";

export function MenuGrid({ items }: { items: MenuItem[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        title="No dishes match your filters"
        description="Try clearing the search or dietary filters to see more of the menu."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}
