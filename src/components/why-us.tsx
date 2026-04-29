import { Gauge, Layers3, Sparkles, Users } from "lucide-react";

const reasons = [
  {
    title: "Fast execution",
    body: "Small senior team, tight feedback loops, and scope discipline — so momentum doesn’t die in meetings.",
    icon: Gauge,
  },
  {
    title: "Founder-level thinking",
    body: "We advise on product and GTM tradeoffs — not just tickets. You get a partner who understands constraints.",
    icon: Users,
  },
  {
    title: "End-to-end ownership",
    body: "From UX to infra and AI guardrails — one accountable team instead of handoff ping-pong.",
    icon: Layers3,
  },
  {
    title: "Scalable architecture",
    body: "Pragmatic defaults that grow with you — observability, security basics, and code that the next hire won’t dread.",
    icon: Sparkles,
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-28 border-b border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Why Datora Labs
            </p>
            <h2 className="mt-3 text-balance font-semibold tracking-tight text-3xl text-foreground sm:text-4xl">
              Built for founders who need outcomes — not another dev shop invoice.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We ship premium work with Stripe-like clarity: modern UI, disciplined
              engineering, and a bias toward measurable business impact.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r) => {
              const Icon = r.icon;
              return (
                <li
                  key={r.title}
                  className="rounded-2xl border border-border/50 bg-muted/30 p-5 backdrop-blur"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-background/80 ring-1 ring-border/60">
                    <Icon className="size-[18px] text-foreground" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="mt-3 font-semibold tracking-tight text-foreground">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {r.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
