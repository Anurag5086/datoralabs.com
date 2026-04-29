import {
  Code2,
  Cpu,
  LayoutDashboard,
  Palette,
  Rocket,
} from "lucide-react";

const services = [
  {
    title: "Full-Stack Development",
    description:
      "Ship dependable products your users trust — performance, security, and maintainability baked in from day one.",
    icon: Code2,
  },
  {
    title: "SaaS & MVP Development",
    description:
      "Go from validated idea to live product fast — onboarding, billing-ready foundations, and a roadmap you can fundraise on.",
    icon: Rocket,
  },
  {
    title: "AI Automation Systems",
    description:
      "Eliminate repetitive work — connect data, automate ops, and integrate LLMs where they actually compound ROI.",
    icon: Cpu,
  },
  {
    title: "Admin Dashboards & Internal Tools",
    description:
      "Give operators clarity and speed — approvals, audits, workflows, and reporting that scales with headcount.",
    icon: LayoutDashboard,
  },
  {
    title: "UI & UX Design",
    description:
      "Turn ambiguity into usable flows — cohesive systems your team won’t fight with after launch.",
    icon: Palette,
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-28 border-b border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Services
          </p>
          <h2 className="mt-3 text-balance font-semibold tracking-tight text-3xl text-foreground sm:text-4xl">
            Outcomes we own end-to-end — not vague “development hours.”
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Lean teams rely on crisp scope, ruthless prioritization, and systems
            that won’t crumble when traffic spikes. That’s where we specialize.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="gradient-border relative flex flex-col rounded-2xl border border-border/50 bg-card/70 p-6 shadow-sm backdrop-blur transition hover:border-border hover:shadow-md"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-muted/70 text-foreground">
                  <Icon className="size-5" aria-hidden strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
