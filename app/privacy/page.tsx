import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { business } from "@/data/business";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl text-charcoal">Privacy Policy</h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-charcoal-soft sm:text-base">
          <p>
            This page is a placeholder. {business.name} has not yet supplied
            a finalised privacy policy for this website.
          </p>
          <p>
            In general, information submitted through the contact and
            catering enquiry forms on this site (such as your name, email,
            phone number and message) is used only to respond to your
            enquiry. This site does not use a database - form submissions
            are sent directly to the business, either by email or through a
            connected form service (see DEPLOYMENT_GUIDE.md for details of
            how the forms are configured).
          </p>
          <p>
            Before this website is launched commercially, this page should
            be replaced with a privacy policy reviewed by {business.name},
            covering what information is collected, how it is stored, and
            who it may be shared with.
          </p>
        </div>
      </Container>
    </section>
  );
}
