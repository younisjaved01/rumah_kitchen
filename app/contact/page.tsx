import type { Metadata } from "next";
import { MapPin, Phone, Clock, AtSign, Navigation } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Rumah Kitchen in Alice Springs - visit us at Yeperenye Shopping Centre, call ahead, or send a message.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-charcoal pt-14 pb-16 text-cream sm:pt-20 sm:pb-20">
        <Container>
          <p className="text-sm font-semibold tracking-[0.2em] text-turmeric uppercase">
            Contact
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-5 max-w-xl text-cream/80 sm:text-lg">
            Questions about the menu, your order, or anything else? We’d
            love to hear from you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={business.phone.href} variant="inverse" icon={<Phone size={16} aria-hidden />}>
              Call Now
            </Button>
            <Button href={business.googleMapsUrl} external variant="secondary" icon={<Navigation size={16} aria-hidden />}>
              Get Directions
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Visit or Call" title="Rumah Kitchen" />

            <dl className="mt-6 space-y-5 text-sm sm:text-base">
              <div className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-chilli" aria-hidden />
                <dd className="text-charcoal-soft">
                  {business.address.line1}
                  <br />
                  {business.address.line2}
                  <br />
                  {business.address.suburb} {business.address.state} {business.address.postcode}
                </dd>
              </div>
              <div className="flex gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-chilli" aria-hidden />
                <dd>
                  <a href={business.phone.href} className="font-semibold text-charcoal hover:text-chilli">
                    {business.phone.display}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <Clock size={20} className="mt-0.5 shrink-0 text-chilli" aria-hidden />
                <dd className="text-charcoal-soft">
                  Monday–Friday: 9:30 am–5:00 pm
                  <br />
                  Saturday: 9:00 am–2:00 pm
                  <br />
                  Sunday and public holidays: Closed
                </dd>
              </div>
              <div className="flex gap-3">
                <AtSign size={20} className="mt-0.5 shrink-0 text-chilli" aria-hidden />
                <dd>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-charcoal hover:text-chilli"
                  >
                    {business.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-warm)]">
              <iframe
                title="Map showing Rumah Kitchen at Yeperenye Shopping Centre, Alice Springs"
                src={business.googleMapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] bg-cream-dark/40 p-6 lg:col-span-3 sm:p-8">
            <SectionHeading eyebrow="Send a Message" title="We'll Get Back to You" />
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
