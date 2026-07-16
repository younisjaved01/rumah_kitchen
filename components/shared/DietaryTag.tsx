import { Leaf, Sprout, WheatOff } from "lucide-react";
import type { MenuItem } from "@/data/menu";

export function DietaryTags({ item }: { item: Pick<MenuItem, "vegetarian" | "vegan" | "glutenFree"> }) {
  if (!item.vegetarian && !item.vegan && !item.glutenFree) return null;

  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Dietary information">
      {item.vegan ? (
        <li className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-2.5 py-1 text-xs font-semibold text-leaf-dark">
          <Sprout size={13} aria-hidden /> Vegan
        </li>
      ) : item.vegetarian ? (
        <li className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-2.5 py-1 text-xs font-semibold text-leaf-dark">
          <Leaf size={13} aria-hidden /> Vegetarian
        </li>
      ) : null}
      {item.glutenFree ? (
        <li className="inline-flex items-center gap-1 rounded-full bg-turmeric/15 px-2.5 py-1 text-xs font-semibold text-charcoal">
          <WheatOff size={13} aria-hidden /> Gluten-free
        </li>
      ) : null}
    </ul>
  );
}
