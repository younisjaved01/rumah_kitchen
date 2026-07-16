import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";

export function MenuHeader() {
  return (
    <section className="bg-charcoal pt-14 pb-10 text-cream sm:pt-20 sm:pb-14">
      <Container>
        <p className="text-sm font-semibold tracking-[0.2em] text-turmeric uppercase">
          {business.cuisine} Menu
        </p>
        <h1 className="font-display mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
          Our Full Menu
        </h1>
        <p className="mt-4 max-w-xl text-cream/80">
          Browse dishes by category, search for something specific, or filter
          by dietary needs. Call ahead to place your order for pickup.
        </p>
      </Container>
    </section>
  );
}
