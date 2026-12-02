import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-60" />
      <div className="container-x relative flex min-h-[70vh] flex-col items-start justify-center py-24">
        <p className="eyebrow mb-6">Error 404 · Off the floor plan</p>
        <h1 className="font-display text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9]">
          This booth <span className="serif-accent font-normal text-accent">isn’t</span> built yet.
        </h1>
        <p className="mt-6 max-w-lg text-graphite">The page you’re looking for has moved or never existed. Let’s get you back to the main hall.</p>
        <div className="mt-10 flex gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="outline">
            Get a quote
          </Button>
        </div>
      </div>
    </section>
  );
}
