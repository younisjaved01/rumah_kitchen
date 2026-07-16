import { MapPin, Phone, AtSign, Navigation } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { OpeningStatusBadge } from "@/components/shared/OpeningStatusBadge";

export function LocationSection() {
  return (
    <section className="bg-cream-dark/60 py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading eyebrow="Find Us" title="Visit Rumah Kitchen" />

          <div className="mt-6">
            <OpeningStatusBadge />
          </div>

          <dl className="mt-6 space-y-5 text-sm sm:text-base">
            <div className="flex gap-3">
              <dt>
                <MapPin size={20} className="mt-0.5 text-chilli" aria-hidden />
                <span className="sr-only">Address</span>
              </dt>
              <dd className="text-charcoal-soft">
                {business.name}
                <br />
                {business.address.line1}
                <br />
                {business.address.line2}
                <br />
                {business.address.suburb} {business.address.state} {business.address.postcode}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt>
                <Phone size={20} className="mt-0.5 text-chilli" aria-hidden />
                <span className="sr-only">Phone</span>
              </dt>
              <dd>
                <a href={business.phone.href} className="font-semibold text-charcoal hover:text-chilli">
                  {business.phone.display}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="pt-0.5">
                <span className="text-xs font-semibold tracking-widest text-charcoal-soft uppercase">
                  Hours
                </span>
              </dt>
              <dd className="text-charcoal-soft">
                Monday–Friday: 9:30 am–5:00 pm
                <br />
                Saturday: 9:00 am–2:00 pm
                <br />
                Sunday and public holidays: Closed
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={business.googleMapsUrl} external icon={<Navigation size={16} aria-hidden />}>
              Get Directions
            </Button>
            <Button href={business.phone.href} variant="outline" icon={<Phone size={16} aria-hidden />}>
              Call Now
            </Button>
            <Button href={business.instagramUrl} external variant="ghost" icon={<AtSign size={16} aria-hidden />}>
              Instagram
            </Button>
          </div>
        </div>

        <div className="min-h-[320px] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-warm)] lg:min-h-full">
          <iframe
            title="Map showing Rumah Kitchen at Yeperenye Shopping Centre, Alice Springs"
            src={business.googleMapsEmbedUrl}
            className="h-full min-h-[320px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
}
