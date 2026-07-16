import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/shared/Container";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { MenuBrowser } from "@/components/menu/MenuBrowser";

export const metadata: Metadata = buildMetadata({
  title: "Full Menu",
  description:
    "Browse the Rumah Kitchen menu of modern South-East Asian meals and snacks - search, filter by category or dietary needs, and call ahead to order.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <MenuHeader />
      <section className="bg-cream py-14 sm:py-16">
        <Container>
          <MenuBrowser />
        </Container>
      </section>
    </>
  );
}
