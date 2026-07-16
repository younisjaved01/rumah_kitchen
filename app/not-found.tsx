import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 text-center sm:py-32">
      <Container>
        <p className="text-sm font-semibold tracking-[0.2em] text-chilli uppercase">404</p>
        <h1 className="font-display mt-3 text-4xl text-charcoal sm:text-5xl">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-charcoal-soft">
          The page you’re looking for doesn’t exist. Head back home or check
          out our menu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to Home</Button>
          <Button href="/menu" variant="outline">
            View Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
