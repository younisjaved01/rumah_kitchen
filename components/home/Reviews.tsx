import { Star, MessageCircleHeart } from "lucide-react";
import { reviews } from "@/data/reviews";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

/**
 * DEVELOPER NOTE: add approved Google/Facebook reviews to data/reviews.ts.
 * This section renders a "coming soon" state automatically until that
 * array is populated - see the comment in data/reviews.ts for the shape.
 */
export function Reviews() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Reviews" title="What Locals Are Saying" align="center" className="mx-auto" />

        {reviews.length === 0 ? (
          <div className="mx-auto mt-10 flex max-w-lg flex-col items-center gap-3 rounded-[var(--radius-card)] bg-cream-dark/50 px-8 py-14 text-center">
            <MessageCircleHeart size={32} className="text-chilli" aria-hidden />
            <p className="font-display text-xl text-charcoal">Customer reviews coming soon.</p>
            <p className="text-sm text-charcoal-soft">
              We’re gathering approved feedback from Rumah Kitchen customers to
              share here.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {reviews.map((review) => (
              <figure key={review.id} className="rounded-[var(--radius-card)] bg-cream-dark/40 p-6">
                <div className="flex items-center gap-1 text-turmeric" aria-hidden>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed text-charcoal">
                  “{review.text}”
                </blockquote>
                <figcaption className="mt-4 text-xs font-semibold text-charcoal-soft">
                  {review.author} · {review.source}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
