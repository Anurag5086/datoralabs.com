import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section
      id="book-call"
      className="scroll-mt-28 border-b border-border/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-muted/80 via-background to-muted/40 p-8 shadow-sm sm:p-12 lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-gradient-to-br from-accent/25 via-accent/10 to-transparent blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 left-1/4 size-[380px] rounded-full bg-gradient-to-tr from-accent/20 to-transparent blur-3xl"
          />

          <div className="relative max-w-2xl">
            <h2 className="text-balance font-semibold tracking-tight text-3xl text-foreground sm:text-4xl">
              Let&apos;s build something that scales
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Tell us where you&apos;re headed — tech due diligence on your
              current stack optional. If we&apos;re a fit, you&apos;ll leave
              with a clear path and next steps (even if we don&apos;t work
              together).
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="mailto:hello@datoralabs.com?subject=Strategy%20call%20-%20Datora%20Labs"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-90"
              >
                Book a Call
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center rounded-lg border border-border/80 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur hover:bg-muted/60"
              >
                See outcomes first
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
