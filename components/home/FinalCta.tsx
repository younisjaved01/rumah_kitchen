import { Phone, UtensilsCrossed, Navigation } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-chilli py-20 text-cream sm:py-24">
      <div className="pattern-batik pointer-events-none absolute inset-0 opacity-10" aria-hidden />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="font-display max-w-2xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
          Your Next South-East Asian Meal Is Waiting
        </h2>
        <p className="max-w-xl text-cream/85">
          Visit us at Yeperenye Shopping Centre, or call ahead and we’ll have
          it ready for you.
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button href="/menu" variant="inverse" size="lg" icon={<UtensilsCrossed size={18} aria-hidden />}>
            View Menu
          </Button>
          <Button
            href={business.phone.href}
            variant="secondary"
            size="lg"
            icon={<Phone size={18} aria-hidden />}
          >
            Call Rumah Kitchen
          </Button>
          <Button
            href={business.googleMapsUrl}
            external
            variant="ghost"
            size="lg"
            className="text-cream hover:text-turmeric"
            icon={<Navigation size={18} aria-hidden />}
          >
            Get Directions
          </Button>
        </div>
      </Container>
    </section>
  );
}
