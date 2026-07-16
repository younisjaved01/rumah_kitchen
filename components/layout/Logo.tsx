import Image from "next/image";
import { business } from "@/data/business";
import { LOGO_PUBLIC_PATH } from "@/lib/utils/logo-path";

/**
 * Presentational only - no filesystem access, safe to import from Client or
 * Server Components. Callers (Header, Footer) determine `hasImage` via
 * `hasLogoImage()` in a Server Component and pass it down as a prop.
 */
export function Logo({
  variant = "dark",
  hasImage = false,
}: {
  variant?: "dark" | "light";
  hasImage?: boolean;
}) {
  if (hasImage) {
    return (
      <Image
        src={LOGO_PUBLIC_PATH}
        alt={business.name}
        width={160}
        height={48}
        className="h-10 w-auto object-contain"
        priority
      />
    );
  }

  const textColor = variant === "light" ? "text-cream" : "text-charcoal";
  const accentColor = variant === "light" ? "text-turmeric" : "text-chilli";

  return (
    <span className={`font-display flex flex-col leading-none ${textColor}`}>
      <span className="text-xl font-semibold tracking-tight sm:text-2xl">
        Rumah
      </span>
      <span className={`text-xl font-semibold tracking-tight sm:text-2xl ${accentColor}`}>
        Kitchen
      </span>
    </span>
  );
}
