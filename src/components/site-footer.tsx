import Link from "next/link";

const footerLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#why-us", label: "Why us" },
  { href: "#book-call", label: "Book a call" },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-28 border-t border-border/40 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div>
          <Link
            href="#top"
            className="text-[15px] font-semibold tracking-tight text-foreground"
          >
            Datora Labs
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Full‑stack development and AI automation for founders and brands who
            need speed without sacrificing quality.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Email</span>
            <br />
            <a
              href="mailto:hello@datoralabs.com"
              className="underline decoration-border underline-offset-4 hover:text-foreground"
            >
              hello@datoralabs.com
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-10 gap-y-4 text-sm font-medium">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Datora Labs. All rights reserved.</p>
          <p className="text-muted-foreground/90">
            Based worldwide · Remote-first engagements
          </p>
        </div>
      </div>
    </footer>
  );
}
