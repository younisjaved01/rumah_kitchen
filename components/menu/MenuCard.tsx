import Image from "next/image";
import { Star } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { Badge } from "@/components/shared/Badge";
import { DevBadge } from "@/components/shared/DevBadge";
import { DietaryTags } from "@/components/shared/DietaryTag";
import { SpiceIndicator } from "@/components/shared/SpiceIndicator";
import { cn } from "@/lib/utils/cn";

export function MenuCard({ item }: { item: MenuItem }) {
  const isAvailable = item.available !== false;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-warm)] transition-transform duration-300",
        isAvailable && "hover:-translate-y-1"
      )}
    >
      {item.isPlaceholder ? <DevBadge label="Sample item" /> : null}

      <div className="relative aspect-4/3 overflow-hidden bg-cream-dark">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-105",
            !isAvailable && "grayscale"
          )}
        />
        {item.featured ? (
          <Badge tone="chilli" className="absolute top-3 right-3">
            <Star size={12} className="fill-current" aria-hidden /> Featured
          </Badge>
        ) : null}
        {!isAvailable ? (
          <div className="absolute inset-0 flex items-center justify-center bg-charcoal/55">
            <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-semibold tracking-wide text-cream uppercase">
              Currently unavailable
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg leading-snug text-charcoal">{item.name}</h3>
          <SpiceIndicator level={item.spiceLevel ?? 0} />
        </div>
        <p className="text-sm leading-relaxed text-charcoal-soft">{item.description}</p>
        <DietaryTags item={item} />
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-base text-chilli">
            {item.price !== undefined ? `$${item.price.toFixed(2)}` : "Ask in store"}
          </span>
          <span className="text-xs font-medium text-charcoal-soft uppercase">{item.category}</span>
        </div>
      </div>
    </article>
  );
}
