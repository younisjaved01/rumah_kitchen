import Link from "next/link";
import { Phone, AtSign, MapPin, Clock } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/layout/Logo";
import { hasLogoImage } from "@/lib/utils/logo";

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo variant="light" hasImage={hasLogoImage()} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
            {business.shortDescription}
          </p>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-turmeric hover:text-turmeric-dark"
          >
            <AtSign size={18} aria-hidden />
            {business.instagramHandle}
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-widest text-cream/50 uppercase">
            Navigate
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {business.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/80 hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-widest text-cream/50 uppercase">
            Visit Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li className="flex gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-turmeric" aria-hidden />
              <span>
                {business.address.line1}
                <br />
                {business.address.line2}
                <br />
                {business.address.suburb} {business.address.state} {business.address.postcode}
              </span>
            </li>
            <li className="flex gap-2">
              <Phone size={18} className="mt-0.5 shrink-0 text-turmeric" aria-hidden />
              <a href={business.phone.href} className="hover:text-cream">
                {business.phone.display}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-widest text-cream/50 uppercase">
            Opening Hours
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li className="flex gap-2">
              <Clock size={18} className="mt-0.5 shrink-0 text-turmeric" aria-hidden />
              <div>
                <p>Mon–Fri: 9:30 am – 5:00 pm</p>
                <p>Saturday: 9:00 am – 2:00 pm</p>
                <p>Sunday: Closed</p>
                <p>{business.publicHolidaysNote}</p>
              </div>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-cream">
              Privacy
            </Link>
            <Link href="/accessibility" className="hover:text-cream">
              Accessibility
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
