"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { OpeningStatusBadge } from "@/components/shared/OpeningStatusBadge";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-charcoal text-cream">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: shouldReduceMotion ? 1 : 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <Image
            src="/images/hero/hero-main.svg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
      </div>

      <Container className="relative flex min-h-[86svh] flex-col justify-end gap-8 py-16 sm:min-h-[80svh] sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-turmeric uppercase backdrop-blur-sm">
            {business.cuisine} Restaurant &amp; Takeaway
          </p>
          <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            {business.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
            Discover modern South-East Asian meals and snacks prepared with bold
            flavour, fresh ingredients and no added MSG.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/menu" size="lg" icon={<UtensilsCrossed size={18} aria-hidden />}>
              View Our Menu
            </Button>
            <Button
              href={business.phone.href}
              variant="inverse"
              size="lg"
              icon={<Phone size={18} aria-hidden />}
            >
              Call to Order
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-3 border-t border-cream/15 pt-6 text-sm"
        >
          <OpeningStatusBadge />
          <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1.5 font-medium backdrop-blur-sm">
            <MapPin size={15} aria-hidden />
            Yeperenye Shopping Centre, Alice Springs
          </span>
          <a
            href={business.phone.href}
            className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1.5 font-medium backdrop-blur-sm hover:bg-cream/20"
          >
            <Phone size={15} aria-hidden />
            {business.phone.display}
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
