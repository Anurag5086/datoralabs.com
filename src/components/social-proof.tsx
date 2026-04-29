const brands = [
  "Northwind",
  "Harbor",
  "Vanta",
  "Meridian",
  "Quill",
  "Frame",
];

export function SocialProof() {
  return (
    <section
      aria-label="Trusted by teams"
      className="border-b border-border/50 bg-muted/30 py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by startups &amp; growing brands
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {brands.map((name) => (
            <span
              key={name}
              className="text-sm font-semibold tracking-tight text-muted-foreground/90 transition-colors hover:text-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
