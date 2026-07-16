import { Hero } from "@/components/home/Hero";
import { PopularDishes } from "@/components/home/PopularDishes";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyRumahKitchen } from "@/components/home/WhyRumahKitchen";
import { Services } from "@/components/home/Services";
import { Gallery } from "@/components/home/Gallery";
import { Reviews } from "@/components/home/Reviews";
import { LocationSection } from "@/components/home/LocationSection";
import { InstagramSection } from "@/components/home/InstagramSection";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <PopularDishes />
      <AboutPreview />
      <WhyRumahKitchen />
      <Services />
      <Gallery />
      <Reviews />
      <LocationSection />
      <InstagramSection />
      <FinalCta />
    </>
  );
}
