import { UtensilsCrossed, ShoppingBag, PhoneCall, CalendarHeart } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { IconCard } from "@/components/ui/IconCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const serviceIcons = {
  "Dine In": UtensilsCrossed,
  Takeaway: ShoppingBag,
  "Phone Orders": PhoneCall,
} as const;

export function Services() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Services" title="How to Enjoy Rumah Kitchen" align="center" className="mx-auto" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {business.services.map((service, index) => (
            <Reveal key={service.name} delay={index * 0.08}>
              <IconCard
                icon={serviceIcons[service.name as keyof typeof serviceIcons]}
                title={service.name}
                description={service.description}
              />
            </Reveal>
          ))}
          <Reveal delay={business.services.length * 0.08}>
            <div className="flex h-full flex-col items-start gap-4 rounded-[var(--radius-card)] border-2 border-dashed border-chilli/30 bg-chilli/5 p-6 sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-chilli/10 text-chilli">
                <CalendarHeart size={24} aria-hidden />
              </span>
              <h3 className="font-display text-lg text-charcoal">Catering</h3>
              <p className="text-sm leading-relaxed text-charcoal-soft">
                {business.cateringConfirmed
                  ? "Catering is available for events and gatherings — get in touch to arrange your order."
                  : "Catering enquiries welcome. Contact us to discuss available food options."}
              </p>
              <Button href="/catering" variant="ghost" size="sm" className="mt-auto -ml-1">
                Enquire about catering
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
