import type { OpeningHoursEntry } from "@/lib/utils/opening-hours";

/**
 * Central business configuration for Rumah Kitchen.
 *
 * Every component should read business details from this file instead of
 * hardcoding copies elsewhere. Fields marked EDITABLE / PLACEHOLDER should be
 * updated once the restaurant owner confirms the real value - see
 * CONTENT_CHECKLIST.md for the full list of outstanding information.
 */

export const openingHours: OpeningHoursEntry[] = [
  { day: "Monday", isoDay: 1, closed: false, open: "09:30", close: "17:00" },
  { day: "Tuesday", isoDay: 2, closed: false, open: "09:30", close: "17:00" },
  { day: "Wednesday", isoDay: 3, closed: false, open: "09:30", close: "17:00" },
  { day: "Thursday", isoDay: 4, closed: false, open: "09:30", close: "17:00" },
  { day: "Friday", isoDay: 5, closed: false, open: "09:30", close: "17:00" },
  { day: "Saturday", isoDay: 6, closed: false, open: "09:00", close: "14:00" },
  { day: "Sunday", isoDay: 0, closed: true },
];

export const business = {
  name: "Rumah Kitchen",
  legalTradingName: "Rumah Kitchen",
  cuisine: "South-East Asian",
  type: "Restaurant and takeaway",

  // EDITABLE: neither tagline is an official registered slogan. Pick one, or
  // supply the owner's preferred wording, then update usages across the site.
  tagline: "South-East Asian Flavours, Made in Alice Springs",
  taglineAlt: "A Taste of Home in the Heart of Alice Springs",

  description:
    "Rumah Kitchen brings a modern taste of South-East Asian cooking to Alice Springs. The kitchen offers flavourful Asian meals and snacks, with a wide variety available throughout the week and no added MSG.",

  shortDescription:
    "A welcoming local Alice Springs kitchen serving modern South-East Asian meals and snacks.",

  phone: {
    display: "(08) 8952 2910",
    href: "tel:+61889522910",
  },

  address: {
    line1: "Shop 26A, Yeperenye Shopping Centre",
    line2: "36–38 Hartley Street",
    suburb: "Alice Springs",
    state: "NT",
    postcode: "0870",
    country: "Australia",
    full: "Shop 26A, Yeperenye Shopping Centre, 36–38 Hartley Street, Alice Springs NT 0870",
  },

  // PLACEHOLDER: replace with the confirmed Google Maps place link for this
  // exact shop before launch. Kept in this single field so every "Get
  // Directions" button and the embed below update together.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Yeperenye+Shopping+Centre+Hartley+Street+Alice+Springs+NT+0870",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Yeperenye+Shopping+Centre,+36-38+Hartley+St,+Alice+Springs+NT+0870&output=embed",

  instagramUrl: "https://www.instagram.com/rumahkitchen/",
  instagramHandle: "@rumahkitchen",

  // PLACEHOLDER: no confirmed public contact email has been supplied yet.
  // The contact/catering forms fall back to a mailto link using this
  // address until it is confirmed or a form backend is connected - see
  // CONTENT_CHECKLIST.md and DEPLOYMENT_GUIDE.md.
  contactEmailPlaceholder: "info@rumahkitchen.example",

  openingHours,
  publicHolidaysNote: "Closed on public holidays",

  services: [
    {
      name: "Dine In",
      description: "Grab a table and enjoy your meal fresh from the kitchen.",
    },
    {
      name: "Takeaway",
      description: "Order at the counter and take your favourites to go.",
    },
    {
      name: "Phone Orders",
      description: "Call ahead and we'll have your order ready for pickup.",
    },
  ],

  // If false, all catering copy uses enquiry-only language. Flip to true only
  // once the business owner confirms catering as a standing service.
  cateringConfirmed: false,

  priceRangePlaceholder: "$$", // PLACEHOLDER: confirm typical spend with owner

  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Catering", href: "/catering" },
    { label: "Contact", href: "/contact" },
  ],

  seo: {
    titleTemplate: "%s | Rumah Kitchen",
    defaultTitle: "Rumah Kitchen | South-East Asian Food in Alice Springs",
    description:
      "Enjoy modern South-East Asian meals and snacks at Rumah Kitchen, located inside Yeperenye Shopping Centre in Alice Springs.",
    // PLACEHOLDER: set the real production domain once one is registered.
    siteUrl: "https://www.rumahkitchen.example",
  },
} as const;

export type Business = typeof business;
