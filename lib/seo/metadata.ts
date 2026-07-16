import type { Metadata } from "next";
import { business } from "@/data/business";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const resolvedTitle = title
    ? business.seo.titleTemplate.replace("%s", title)
    : business.seo.defaultTitle;
  const resolvedDescription = description ?? business.seo.description;
  const url = new URL(path, business.seo.siteUrl).toString();

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: url },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: business.name,
      locale: "en_AU",
      type: "website",
      images: [
        {
          url: "/images/hero/hero-main.svg",
          width: 1600,
          height: 1200,
          alt: `${business.name} - South-East Asian food in Alice Springs`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: ["/images/hero/hero-main.svg"],
    },
  };
}
