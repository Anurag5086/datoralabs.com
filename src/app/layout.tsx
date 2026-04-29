import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://datoralabs.com"),
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  title: {
    default: "Datora Labs — Full-Stack Development & AI Automation",
    template: "%s | Datora Labs",
  },
  description:
    "We help startups and brands ship scalable web apps, mobile apps, SaaS, admin dashboards, and AI automation — fast, premium, and built to last.",
  keywords: [
    "full-stack development agency",
    "MVP development",
    "SaaS development",
    "AI automation",
    "admin dashboard",
    "startup engineering",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://datoralabs.com",
    siteName: "Datora Labs",
    title: "Datora Labs — Full-Stack Development & AI Automation",
    description:
      "Build scalable tech products and AI systems that drive revenue. Web, mobile, SaaS, dashboards, and automation — end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Datora Labs — Full-Stack Development & AI Automation",
    description:
      "Premium engineering for founders: web, mobile, SaaS, dashboards, and AI automation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <JsonLd />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
