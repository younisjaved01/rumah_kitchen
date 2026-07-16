import { Phone, UtensilsCrossed } from "lucide-react";
import { business } from "@/data/business";
import { Button } from "@/components/ui/Button";

export function StickyMobileCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-charcoal/10 bg-cream/95 p-3 backdrop-blur-sm lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <Button
        href={business.phone.href}
        variant="outline"
        className="flex-1"
        icon={<Phone size={16} aria-hidden />}
      >
        Call Now
      </Button>
      <Button href="/menu" variant="primary" className="flex-1" icon={<UtensilsCrossed size={16} aria-hidden />}>
        View Menu
      </Button>
    </div>
  );
}
