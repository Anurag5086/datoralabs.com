import { Quote } from "lucide-react";

const quotes = [
  {
    quote:
      "They didn’t just build what we asked — they challenged assumptions and saved us a quarter of wasted build time.",
    name: "Alex R.",
    role: "Founder, early-stage SaaS",
  },
  {
    quote:
      "Crisp communication, fast iteration, and an eye for what will actually matter post-launch. Rare combo.",
    name: "Priya S.",
    role: "Head of Product, growth-stage brand",
  },
  {
    quote:
      "Our AI workflow went from slide-deck hype to dependable internal tooling. The governance piece was clutch.",
    name: "Marcus L.",
    role: "COO, operations-heavy SMB",
  },
];

export function Testimonials() {
  return (
    <section
      aria-label="Testimonials"
      className="relative overflow-hidden border-b border-border/40 py-20 sm:py-28"
    >
      <div
        className="mesh-bg pointer-events-none absolute inset-0 -z-10 opacity-70"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Testimonials
          </p>
          <h2 className="mt-3 text-balance font-semibold tracking-tight text-3xl text-foreground sm:text-4xl">
            Trusted by founders and operators doing serious work.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Placeholder attributions — replace with real approvals when ready.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {quotes.map((t) => (
            <figure
              key={t.quote}
              className="flex h-full flex-col rounded-2xl border border-border/50 bg-background/70 p-6 shadow-sm backdrop-blur"
            >
              <Quote className="size-6 text-accent" aria-hidden />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border/50 pt-5 text-sm">
                <span className="font-semibold text-foreground">{t.name}</span>
                <span className="block text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
