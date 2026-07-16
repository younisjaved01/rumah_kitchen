"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, UtensilsCrossed } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export function Header({ hasLogoImage = false }: { hasLogoImage?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full transition-shadow duration-300",
        scrolled
          ? "bg-cream/95 shadow-[0_8px_24px_-16px_rgba(36,31,27,0.35)] backdrop-blur-sm"
          : "bg-cream/80 backdrop-blur-sm"
      )}
    >
      <Container className="flex h-18 items-center justify-between py-3">
        <Link href="/" className="shrink-0" aria-label={`${business.name} home`}>
          <Logo hasImage={hasLogoImage} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {business.nav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-chilli/10 text-chilli"
                    : "text-charcoal-soft hover:bg-charcoal/5 hover:text-charcoal"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={business.phone.href} variant="outline" size="sm" icon={<Phone size={16} aria-hidden />}>
            Call Now
          </Button>
          <Button href="/menu" variant="primary" size="sm" icon={<UtensilsCrossed size={16} aria-hidden />}>
            View Menu
          </Button>
        </div>

        <MobileNav />
      </Container>
    </header>
  );
}
