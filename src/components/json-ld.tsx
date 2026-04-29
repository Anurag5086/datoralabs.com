const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Datora Labs",
  description:
    "Premium full-stack development and AI automation agency helping startups and brands ship web apps, mobile apps, SaaS, dashboards, and AI-powered systems.",
  url: "https://datoralabs.com",
  areaServed: "Worldwide",
  serviceType: [
    "Full-Stack Software Development",
    "SaaS & MVP Development",
    "AI Automation",
    "UI/UX Design",
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationLd),
      }}
    />
  );
}
