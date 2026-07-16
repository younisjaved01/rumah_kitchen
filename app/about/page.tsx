import type { Metadata } from "next";
import Image from "next/image";
import { ChefHat, Leaf, MapPinned, Sparkles, Users, UtensilsCrossed } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IconCard } from "@/components/ui/IconCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Rumah Kitchen, a local Alice Springs kitchen serving modern South-East Asian meals and snacks with no added MSG.",
  path: "/about",
});

const philosophyPoints = [
  {
    icon: Sparkles,
    title: "Modern South-East Asian Cooking",
    description:
      "Our menu draws on the comforting, bold flavours of South-East Asian cooking, presented in a way that suits everyday dining and takeaway.",
  },
  {
    icon: Leaf,
    title: "No Added MSG",
    description:
      "We season our food with fresh ingredients and aromatics rather than added MSG, so every dish is cooked with care.",
  },
  {
    icon: MapPinned,
    title: "Part of the Alice Springs Community",
    description:
      "You'll find us inside Yeperenye Shopping Centre, a convenient and familiar spot for locals and visitors passing through Alice Springs.",
  },
  {
    icon: UtensilsCrossed,
    title: "Freshly Prepared, Daily",
    description:
      "Meals and snacks are prepared fresh throughout the week, with variety across our menu so there’s always something to try.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-charcoal pt-14 pb-16 text-cream sm:pt-20 sm:pb-20">
        <Container>
          <p className="text-sm font-semibold tracking-[0.2em] text-turmeric uppercase">
            About Us
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
            A Local Kitchen With South-East Asian Roots
          </h1>
          <p className="mt-5 max-w-xl text-cream/80 sm:text-lg">
            {business.description}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              title="Bringing South-East Asian Cooking to Alice Springs"
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal-soft sm:text-lg">
              <p>
                Rumah Kitchen was created to bring a modern take on
                South-East Asian food to Alice Springs. Our kitchen focuses
                on flavourful meals and snacks that are approachable for
                everyone, whether you’re after a quick lunch or a comforting
                dinner to take home.
              </p>
              <p>
                Being located inside Yeperenye Shopping Centre means we’re
                easy to find and easy to visit as part of your day, with a
                menu designed to offer variety throughout the week.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/about/about-story.svg"
                alt="Placeholder image representing the Rumah Kitchen story"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-dark/60 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Approach"
            title="What Guides Our Cooking"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {philosophyPoints.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.08}>
                <IconCard {...point} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/about/about-kitchen.svg"
                alt="Placeholder image representing food preparation at Rumah Kitchen"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <SectionHeading eyebrow="Food Preparation" title="Freshly Prepared, With Care" />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal-soft sm:text-lg">
              <p>
                Our team prepares meals and snacks fresh, aiming for bold,
                well-balanced flavour without added MSG. We keep variety
                across the week so regulars always have something new to try
                alongside their favourites.
              </p>
              <p>
                Dishes are prepared for dine-in and takeaway, so whether
                you’re eating in or heading back to work or home, your food
                is ready to enjoy.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-dark/60 py-16 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Local Service" title="Friendly Faces, Local Service" />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal-soft sm:text-lg">
              <p>
                Rumah Kitchen is proud to be part of the Alice Springs
                community. We aim to make every visit welcoming, whether
                you’re stopping by for a quick snack or ordering ahead by
                phone.
              </p>
              <p>
                Our team is here to help you find something you’ll enjoy,
                every time you visit.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-charcoal-soft">
              <span className="inline-flex items-center gap-2">
                <ChefHat size={18} className="text-chilli" aria-hidden /> Freshly prepared
              </span>
              <span className="inline-flex items-center gap-2">
                <Users size={18} className="text-chilli" aria-hidden /> Friendly local team
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src="/images/about/about-dishes.svg"
                alt="Placeholder image representing a selection of Rumah Kitchen dishes"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-chilli py-16 text-cream sm:py-20">
        <div className="pattern-batik pointer-events-none absolute inset-0 opacity-10" aria-hidden />
        <Container className="relative flex flex-col items-center gap-5 text-center">
          <h2 className="font-display max-w-xl text-3xl sm:text-4xl">
            Come and Visit Rumah Kitchen
          </h2>
          <p className="max-w-lg text-cream/85">
            Find us inside Yeperenye Shopping Centre, Shop 26A, Alice Springs.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button href="/menu" variant="inverse" size="lg">
              View Our Menu
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Get in Touch
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
