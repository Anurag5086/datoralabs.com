import { ArrowRight, Compass, Hammer, Rocket, Sparkles } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Discovery & Planning",
    body: "We align on goals, constraints, and success metrics — then shape a plan you can actually budget against.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Design & Prototyping",
    body: "Interactive flows and high-signal UI — reduce rework and get stakeholders aligned before code gets expensive.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Development",
    body: "Ship in tight loops with transparent progress — clean architecture, tests where it matters, and zero mystery dates.",
    icon: Hammer,
  },
  {
    step: "04",
    title: "Launch & Scale",
    body: "Hardening, observability, and iteration — so growth doesn’t turn into fire drills.",
    icon: Rocket,
  },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-28 border-b border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Process
            </p>
            <h2 className="mt-3 text-balance font-semibold tracking-tight text-3xl text-foreground sm:text-4xl">
              A simple, visual path from idea to production.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              No black boxes. You get clarity at every step — with artifacts you
              can reuse across product, sales, and hiring.
            </p>
          </div>
          <a
            href="#book-call"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background hover:opacity-90"
          >
            Talk through your roadmap
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>

        <ol className="mt-14 grid gap-5 lg:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.step} className="relative flex flex-col">
                {i < steps.length - 1 ? (
                  <span
                    className="absolute left-[22px] top-14 hidden h-[calc(100%-2.75rem)] w-px bg-gradient-to-b from-border via-accent/35 to-transparent lg:block"
                    aria-hidden
                  />
                ) : null}
                <div className="relative flex gap-4 rounded-2xl border border-border/50 bg-muted/35 p-5 backdrop-blur">
                  <span className="flex size-[44px] shrink-0 items-center justify-center rounded-xl bg-background/80 shadow-sm ring-1 ring-border/60">
                    <Icon className="size-5 text-foreground" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Step {s.step}
                    </span>
                    <h3 className="mt-1 font-semibold leading-snug tracking-tight text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.body}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
