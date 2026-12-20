import { business } from "@/config/business";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function homepageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: business.name,
    alternateName: business.alternateName,
    foundingDate: business.foundingDate,
    telephone: business.phones.primaryTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Ballia", "Bansdih", "Sahatwar", "Reoti", "Maniyar", "Sukhpura"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "18:00",
    },
    paymentAccepted: business.paymentAccepted,
  };
}
