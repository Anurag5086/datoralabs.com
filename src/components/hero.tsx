"use client";

import Link from "next/link";

function HeroMockup() {
  return (
    <div className="relative mx-auto aspect-[16/13] max-w-xl lg:aspect-[16/11] lg:max-w-none">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 rounded-[28px] bg-gradient-to-br from-accent/25 via-accent/10 to-transparent blur-3xl md:-inset-12"
      />
      <div className="gradient-border relative isolate overflow-hidden rounded-2xl border border-border/50 shadow-2xl shadow-black/[0.08] backdrop-blur dark:shadow-black/40">
        <div className="flex items-center justify-between gap-4 border-b border-border/70 bg-muted/40 px-4 py-2.5">
          <div className="flex gap-2">
            <span className="size-3 rounded-full bg-red-400/90" />
            <span className="size-3 rounded-full bg-amber-400/90" />
            <span className="size-3 rounded-full bg-emerald-400/90" />
          </div>
          <span className="rounded-md bg-muted/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Live preview
          </span>
        </div>

        <div className="grid gap-px bg-border/70 sm:grid-cols-[1fr_minmax(0,0.92fr)]">
          <div className="space-y-3 bg-muted/30 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Pipeline health
            </p>
            <div className="space-y-2">
              {[72, 45, 88, 64].map((h, i) => (
                <div
                  key={i}
                  className="flex items-end gap-2"
                  style={{
                    opacity: [0.45, 0.65, 0.95, 0.75][i],
                  }}
                >
                  <div className="h-8 w-full max-w-[100px] overflow-hidden rounded-md bg-muted">
                    <div
                      className="h-full rounded-md bg-gradient-to-t from-accent/80 to-accent/30"
                      style={{ width: `${h}%` }}
                    />
                  </div>
                  <span className="pb-1 text-[10px] tabular-nums text-muted-foreground">
                    {(h / 100).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-border/60 bg-background/70 p-2.5 text-[10px] text-muted-foreground">
              Automated sync • last run <span className="tabular-nums">2m</span>{" "}
              ago
            </div>
          </div>

          <div className="relative space-y-3 bg-background/80 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Revenue uplift
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Attribution model v2 deployed
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                +18.4%
              </span>
            </div>
            <div className="rounded-xl border border-border/60 bg-gradient-to-br from-accent/15 via-accent/5 to-transparent p-3">
              <div className="mb-3 flex gap-2">
                <span className="h-px flex-1 rounded-full bg-foreground/20" />
                <span className="h-px flex-[1.2] rounded-full bg-foreground/10" />
                <span className="h-px flex-[1.8] rounded-full bg-foreground/20" />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-lg font-semibold tracking-tight text-foreground">
                    842
                  </div>
                  <div className="text-[10px] text-muted-foreground">Signals</div>
                </div>
                <div>
                  <div className="text-lg font-semibold tracking-tight text-foreground">
                    94%
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    SLA hit rate
                  </div>
                </div>
                <div>
                  <div className="text-lg font-semibold tracking-tight text-foreground">
                    41
                  </div>
                  <div className="text-[10px] text-muted-foreground">Workflows</div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Lead routing", "Invoice sync", "LLM QA"].map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border/60 bg-muted/50 px-2 py-1 text-[10px] font-medium text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/50"
    >
      <div className="mesh-bg absolute inset-0 -z-10" aria-hidden />
      <div
        aria-hidden
        className="grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, transparent 85%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="flex flex-col justify-center">
          <p className="mb-6 inline-flex max-w-fit animate-fade-up rounded-full border border-border/80 bg-muted/40 px-3 py-1 text-[13px] text-muted-foreground [animation-delay:40ms] md:text-sm">
            Premium full‑stack &amp; AI · outcomes over output
          </p>

          <h1
            id="hero-heading"
            className="animate-fade-up font-semibold tracking-tight text-[2rem] leading-[1.12] text-foreground [animation-delay:90ms] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
          >
            We build scalable tech products{" "}
            <span className="gradient-text">&amp; AI systems</span> that drive{" "}
            revenue
          </h1>

          <p className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-muted-foreground [animation-delay:140ms] sm:text-lg">
            Web apps, mobile, SaaS, admin dashboards, and AI automation —
            engineered for reliability, obsessed with clarity, optimized for{" "}
            growth.
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:190ms]">
            <Link
              href="#book-call"
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background shadow-sm transition hover:opacity-90"
            >
              Book a Free Strategy Call
            </Link>
            <Link
              href="#work"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-card/70 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur transition hover:bg-muted/80"
            >
              View Work
            </Link>
          </div>

          <dl className="mt-14 grid animate-fade-up gap-8 border-t border-border/60 pt-8 [animation-delay:240ms] sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Time to MVP
              </dt>
              <dd className="mt-2 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                Weeks, not quarters
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Model
              </dt>
              <dd className="mt-2 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                Dedicated pod
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Stack focus
              </dt>
              <dd className="mt-2 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                Modern &amp; maintainable
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex animate-fade-up items-center [animation-delay:120ms] lg:justify-end">
          <div className="animate-float-soft w-full max-w-xl">
            <HeroMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
