const cases = [
  {
    category: "B2B SaaS",
    headline: "Onboarding collapsed from days to minutes",
    problem:
      "A growing SaaS team was onboarding customers manually — errors piled up and expansion stalled.",
    solution:
      "We rebuilt guided onboarding, role-based access, and lightweight automation so sales could self-serve without engineering babysitting every account.",
    outcome: "New customer activation improved in the first sprint; support tickets dropped meaningfully.",
    metrics: ["~4× faster activation", "-32% onboarding support load (8 weeks)"],
  },
  {
    category: "Operations",
    headline: "AI copilots for high-volume workflows",
    problem:
      "Back-office teams were drowning in repetitive triage across email, spreadsheets, and three internal tools.",
    solution:
      "We integrated data sources, defined guardrails, and shipped an automation layer with human review where risk mattered.",
    outcome: "Stable throughput with fewer errors — and an audit trail leadership could trust.",
    metrics: ["~18 hrs/week reclaimed (ops pod)", "Review latency −41%"],
  },
  {
    category: "Commerce",
    headline: "Checkout & admin that survived peak traffic",
    problem:
      "Seasonal spikes exposed fragile infrastructure — slow pages, inconsistent inventory, and fragile admin workflows.",
    solution:
      "Performance hardening, caching strategy, and a resilient admin console for catalog, promos, and fulfillment.",
    outcome: "Peak traffic held steady with improved conversion and fewer operational fire drills.",
    metrics: ["p95 page time improved materially", "Ops incidents ↓ during peak"],
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="scroll-mt-28 border-b border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Case studies
          </p>
          <h2 className="mt-3 text-balance font-semibold tracking-tight text-3xl text-foreground sm:text-4xl">
            Real problems. Clear solutions. Measurable outcomes.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Illustrative composites based on typical engagements — tailored
            scopes available on the strategy call.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.headline}
              className="flex flex-col rounded-2xl border border-border/50 bg-card/80 p-6 shadow-sm backdrop-blur transition hover:border-border"
            >
              <span className="inline-flex w-fit rounded-full border border-border/70 bg-muted/50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {c.category}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                {c.headline}
              </h3>
              <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold text-foreground">Problem</dt>
                  <dd className="mt-1 text-muted-foreground">{c.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">Solution</dt>
                  <dd className="mt-1 text-muted-foreground">{c.solution}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">Outcome</dt>
                  <dd className="mt-1 text-muted-foreground">{c.outcome}</dd>
                </div>
              </dl>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-border/50 pt-5">
                {c.metrics.map((m) => (
                  <li
                    key={m}
                    className="rounded-lg border border-border/60 bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
