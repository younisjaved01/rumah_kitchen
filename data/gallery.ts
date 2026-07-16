/**
 * Placeholder gallery images. Replace each `src` with an approved restaurant
 * photo before launch — see IMAGE_REPLACEMENT_GUIDE.md for exact filenames
 * and recommended dimensions.
 */
export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  span?: "tall" | "wide" | "normal";
};

export const galleryImages: GalleryImage[] = [
  {
    id: "gallery-1",
    src: "/images/gallery/gallery-01.svg",
    alt: "Placeholder image — plated South-East Asian rice dish",
    span: "wide",
  },
  {
    id: "gallery-2",
    src: "/images/gallery/gallery-02.svg",
    alt: "Placeholder image — bowl of noodle soup",
    span: "tall",
  },
  {
    id: "gallery-3",
    src: "/images/gallery/gallery-03.svg",
    alt: "Placeholder image — grilled skewers with dipping sauce",
  },
  {
    id: "gallery-4",
    src: "/images/gallery/gallery-04.svg",
    alt: "Placeholder image — curry dish with fresh herbs",
  },
  {
    id: "gallery-5",
    src: "/images/gallery/gallery-05.svg",
    alt: "Placeholder image — fresh ingredients and spices",
    span: "tall",
  },
  {
    id: "gallery-6",
    src: "/images/gallery/gallery-06.svg",
    alt: "Placeholder image — takeaway packaging presentation",
  },
  {
    id: "gallery-7",
    src: "/images/gallery/gallery-07.svg",
    alt: "Placeholder image — iced drink with garnish",
  },
  {
    id: "gallery-8",
    src: "/images/gallery/gallery-08.svg",
    alt: "Placeholder image — sharing plate of snacks",
    span: "wide",
  },
];
