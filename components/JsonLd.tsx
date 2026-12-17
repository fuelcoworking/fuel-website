import {
  BUSINESS,
  FAQS,
  HOURS,
  MEMBERSHIPS,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site-config";

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are static strings we control.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    email: BUSINESS.email,
    telephone: BUSINESS.phoneE164,
    image: absoluteUrl("/images/hero.jpg"),
    logo: absoluteUrl("/images/fuel-logo.png"),
    priceRange: "$100 to $800 per month",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    areaServed: { "@type": "City", name: "Spokane, WA" },
    openingHoursSpecification: HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    amenityFeature: [
      "High-speed Wi-Fi",
      "Coffee",
      "Hot desks",
      "Dedicated desks",
      "Private offices",
      "Meeting space",
      "Event space",
    ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    knowsAbout: [
      "Coworking",
      "Startups",
      "Entrepreneurship",
      "Spokane startup community",
    ],
    makesOffer: [
      ...MEMBERSHIPS.map((m) => ({
        "@type": "Offer",
        name: m.name,
        description: m.summary,
        price: m.price,
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: m.price,
          priceCurrency: "USD",
          unitCode: "MON",
        },
        url: absoluteUrl("/#workspaces"),
      })),
      {
        "@type": "Offer",
        name: "Free day pass",
        description: "24 hours of coworking access, no card or commitment required.",
        price: 0,
        priceCurrency: "USD",
        url: absoluteUrl("/free-day"),
      },
    ],
    sameAs: BUSINESS.sameAs,
  };
}

export function LocalBusinessJsonLd() {
  return <Script data={localBusinessSchema()} />;
}

export function WebsiteJsonLd() {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BUSINESS.name,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#business` },
      }}
    />
  );
}

export function FaqJsonLd() {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}
