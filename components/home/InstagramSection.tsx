import Image from "next/image";
import { AtSign, ArrowUpRight } from "lucide-react";
import { business } from "@/data/business";
import { galleryImages } from "@/data/gallery";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";

const featuredImages = galleryImages.slice(0, 6);

export function InstagramSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-chilli/10 text-chilli">
            <AtSign size={22} aria-hidden />
          </span>
          <h2 className="font-display text-3xl text-charcoal sm:text-4xl">
            Follow {business.instagramHandle}
          </h2>
          <p className="max-w-md text-sm text-charcoal-soft sm:text-base">
            See what’s fresh from the kitchen. Placeholder images shown below
            until approved restaurant photos are supplied.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featuredImages.map((image) => (
            <a
              key={image.id}
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl focus-visible:outline-3 focus-visible:outline-turmeric"
              aria-label={`View ${business.instagramHandle} on Instagram`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-charcoal/0 text-cream opacity-0 transition-all duration-300 group-hover:bg-charcoal/50 group-hover:opacity-100">
                <ArrowUpRight size={22} aria-hidden />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href={business.instagramUrl} external variant="outline" icon={<AtSign size={16} aria-hidden />}>
            Follow on Instagram
          </Button>
        </div>
      </Container>
    </section>
  );
}
