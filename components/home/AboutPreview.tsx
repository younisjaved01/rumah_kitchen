import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const points = [
  "No added MSG in our cooking",
  "Proudly local to Alice Springs",
  "Daily variety across the menu",
  "Approachable South-East Asian food for everyone",
];

export function AboutPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-16/10 overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/about/about-story.svg"
                alt="Placeholder image representing the Rumah Kitchen story"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/about/about-kitchen.svg"
                alt="Placeholder image representing the Rumah Kitchen preparation area"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/about/about-dishes.svg"
                alt="Placeholder image representing a selection of Rumah Kitchen dishes"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading eyebrow="About Rumah Kitchen" title="Big Flavours. Local Kitchen." />
          <p className="mt-5 text-base leading-relaxed text-charcoal-soft sm:text-lg">
            Located in the heart of Alice Springs, Rumah Kitchen serves a modern
            take on South-East Asian food. Our menu is made for people who
            enjoy comforting meals, bold spices and friendly local service.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-charcoal sm:text-base">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-leaf" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/about" variant="outline">
              Learn More About Us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
