import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Accessibility",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl text-charcoal">Accessibility Statement</h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-charcoal-soft sm:text-base">
          <p>
            {business.name} aims for this website to be usable by as many
            people as possible, and has been built with accessibility in
            mind, targeting WCAG 2.1 AA guidance where practical. This
            includes semantic HTML, keyboard-accessible navigation, visible
            focus states, labelled form controls and descriptive alt text on
            images.
          </p>
          <p>
            If you experience any difficulty accessing information on this
            website, please contact us by phone at{" "}
            <a href={business.phone.href} className="font-semibold text-chilli">
              {business.phone.display}
            </a>{" "}
            or through the contact form, and we will do our best to help.
          </p>
        </div>
      </Container>
    </section>
  );
}
