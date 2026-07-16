import { business } from "@/data/business";

/**
 * Restaurant / LocalBusiness structured data (schema.org). Deliberately
 * omits `aggregateRating` / `review` - no confirmed rating or review count
 * has been supplied, and inventing one would be misleading.
 */
export function getRestaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: business.name,
    servesCuisine: business.cuisine,
    description: business.description,
    telephone: business.phone.display,
    priceRange: business.priceRangePlaceholder,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.line1}, ${business.address.line2}`,
      addressLocality: business.address.suburb,
      addressRegion: business.address.state,
      postalCode: business.address.postcode,
      addressCountry: "AU",
    },
    url: business.seo.siteUrl,
    sameAs: [business.instagramUrl],
    openingHoursSpecification: business.openingHours
      .filter((h) => !h.closed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${dayName(h.day)}`,
        opens: h.open,
        closes: h.close,
      })),
  };
}

function dayName(day: string) {
  return day; // schema.org day names match our display names (Monday, Tuesday, ...)
}
