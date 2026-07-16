import type { Metadata } from "next";
import { Briefcase, Users2, PartyPopper, Boxes, HelpCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CateringForm } from "@/components/forms/CateringForm";

export const metadata: Metadata = buildMetadata({
  title: "Catering",
  description:
    "Planning a workplace lunch, family gathering or community event in Alice Springs? Get in touch with Rumah Kitchen to discuss food options.",
  path: "/catering",
});

const enquiryOptions = [
  { icon: Briefcase, label: "Workplace Lunch" },
  { icon: Users2, label: "Family Gathering" },
  { icon: PartyPopper, label: "Community Event" },
  { icon: Boxes, label: "Group Order" },
  { icon: HelpCircle, label: "Other" },
];

export default function CateringPage() {
  return (
    <>
      <section className="bg-charcoal pt-14 pb-16 text-cream sm:pt-20 sm:pb-20">
        <Container>
          <p className="text-sm font-semibold tracking-[0.2em] text-turmeric uppercase">
            Catering
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
            Catering Enquiries Welcome
          </h1>
          <p className="mt-5 max-w-xl text-cream/80 sm:text-lg">
            Planning a workplace lunch, family gathering or community event?
            Contact Rumah Kitchen to discuss available food options and order
            sizes.
          </p>
          {!business.cateringConfirmed ? (
            <p className="mt-4 max-w-xl text-sm text-cream/60">
              Catering is not yet a confirmed standing service - every
              enquiry is discussed directly with our team so we can let you
              know what’s possible for your event.
            </p>
          ) : null}
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What Can We Help With?"
            title="Tell Us About Your Event"
            align="center"
            className="mx-auto"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {enquiryOptions.map(({ icon: Icon, label }, index) => (
              <Reveal key={label} delay={index * 0.05}>
                <div className="flex h-full flex-col items-center gap-3 rounded-[var(--radius-card)] bg-cream-dark/50 p-5 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-chilli/10 text-chilli">
                    <Icon size={20} aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-charcoal">{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-dark/60 py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Get in Touch" title="Send a Catering Enquiry" />
            <p className="mt-4 text-sm leading-relaxed text-charcoal-soft sm:text-base">
              Fill in the form with as much detail as you can, and our team
              will get back to you to discuss what’s available. You’re also
              welcome to call us directly.
            </p>
            <p className="mt-4 text-xs text-charcoal-soft italic">
              Note: delivery, staffing, table service, equipment hire and
              fixed packages are not currently confirmed services - we’ll
              let you know what we can offer when we get in touch.
            </p>
            <div className="mt-6">
              <Button href={business.phone.href} variant="outline" icon={<Phone size={16} aria-hidden />}>
                Call {business.phone.display}
              </Button>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-warm)] lg:col-span-3 sm:p-8">
            <CateringForm />
          </div>
        </Container>
      </section>
    </>
  );
}
