const primaryPhone = "7860076405";
const primaryPhoneTel = `+91${primaryPhone}`;

export const business = {
  name: "Pandey Auto Centre",
  alternateName: "Pandey Ji & Sons",
  foundingDate: "2016-01",
  foundingLabel: "Est. January 2016",
  experienceLabel: "10+ Years in Bansdih",
  tagline: "Authentic Two-Wheeler Spare Parts & Service Counter",
  address: {
    street: "Maniyar Road, Near Main Chowk",
    locality: "Bansdih",
    region: "Maniyar Chak, Uttar Pradesh",
    postalCode: "277202",
    country: "India",
  },
  phones: {
    primary: primaryPhone,
    primaryTel: primaryPhoneTel,
  },
  whatsapp: `https://wa.me/${primaryPhoneTel.replace("+", "")}`,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pandey+Auto+Centre+Bansdih+Uttar+Pradesh",
  catalogFreshness: "December 2026",
  openingHours: "Monday–Sunday, 08:00 AM – 06:00 PM IST",
  paymentAccepted: ["Cash", "UPI", "Google Pay", "PhonePe", "Paytm"],
  serviceOptions: [
    "In-store shopping",
    "On-site inspection & old-part fitment consultation",
    "In-store pick-up for online/WhatsApp orders",
    "Local delivery / wholesale mechanic dispatch",
  ],
} as const;
