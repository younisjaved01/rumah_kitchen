import { BadgeCheck, ChefHat, Sparkles, MapPinned } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { IconCard } from "@/components/ui/IconCard";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    icon: BadgeCheck,
    title: "No Added MSG",
    description: "We cook with fresh ingredients and bold seasoning, without added MSG.",
  },
  {
    icon: ChefHat,
    title: "Freshly Prepared",
    description: "Meals and snacks are prepared fresh in-house throughout the week.",
  },
  {
    icon: Sparkles,
    title: "South-East Asian Flavours",
    description: "A modern menu inspired by the comforting flavours of South-East Asia.",
  },
  {
    icon: MapPinned,
    title: "Local Alice Springs Kitchen",
    description: "Proudly serving the Alice Springs community from Yeperenye Shopping Centre.",
  },
];

export function WhyRumahKitchen() {
  return (
    <section className="bg-cream-dark/60 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Rumah Kitchen"
          title="Cooked With Care, Served Locally"
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 0.08}>
              <IconCard {...reason} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
