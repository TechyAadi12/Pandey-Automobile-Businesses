export type LocationPage = {
  slug: string;
  name: string;
  priority: "1.0" | "0.9" | "0.8";
  title: string;
  description: string;
  h1: string;
  intro: string;
  corridor: string;
  modelFocus: string[];
  faqs: { question: string; answer: string }[];
};

export const ACTIVE_LOCATIONS: LocationPage[] = [
  {
    slug: "two-wheeler-spare-parts-ballia",
    name: "Ballia",
    priority: "1.0",
    title: "Two-Wheeler Spare Parts in Ballia | Wholesale & Retail | Est. 2016",
    description: "Genuine two-wheeler spare parts and wholesale mechanic supplies across Ballia district. Visit Pandey Auto Centre on Maniyar Road, Bansdih for fitment help.",
    h1: "Two-Wheeler Genuine Spare Parts in Ballia",
    intro: "Pandey Auto Centre serves garages and riders across Ballia, Tikhampur and Bahadurpur with genuine OEM and verified aftermarket compatible parts.",
    corridor: "Station Road & Tikhampur Ballia",
    modelFocus: ["Activa 6G CVT Belt", "Splendor Plus Chain Kit", "Pulsar 150 Clutch Plate", "Classic 350 Oil Filter"],
    faqs: [
      { question: "Where can I buy genuine two-wheeler parts in Ballia?", answer: "You can visit or WhatsApp Pandey Auto Centre in Bansdih for retail and wholesale two-wheeler parts with old-part fitment support." },
      { question: "Do you supply local garages in Ballia?", answer: "Yes. Local garages can request wholesale rates, batch verification and rapid morning pickup or nearby dispatch." },
      { question: "Can you help match an old part?", answer: "Bring the old part or a clear number plate and part photo to our Maniyar Road counter for fitment consultation." },
      { question: "Which Ballia areas do you serve?", answer: "Our service corridor includes Ballia city, Tikhampur, Bahadurpur, Bansdih and nearby transit towns." },
    ],
  },
  {
    slug: "bike-spare-parts-bansdih",
    name: "Bansdih",
    priority: "0.9",
    title: "Bike Spare Parts Bansdih & Bansdeeh | Pandey Auto Centre",
    description: "Retail and wholesale bike spare parts in Bansdih/Bansdeeh. Genuine OEM and compatible parts, old-part matching and in-store pickup, Est. January 2016.",
    h1: "Bike Spare Parts at Our Bansdih Home Counter",
    intro: "Shop directly at the real Pandey Auto Centre physical counter on Maniyar Road, Near Main Chowk. Walk in for parts inspection and correct fitment.",
    corridor: "Maniyar Road, Bansdih",
    modelFocus: ["Splendor Plus Rolon Chain Kit", "Activa 6G CVT Belt", "Jupiter 125 Oil Filter", "Raider 125 Brake Pads"],
    faqs: [
      { question: "What is the exact location of the store?", answer: "Pandey Auto Centre is on Maniyar Road, Near Main Chowk, Maniyar Chak, Bansdih, Uttar Pradesh 277202." },
      { question: "Do you stock both genuine and aftermarket parts?", answer: "We stock genuine OEM and verified aftermarket compatible parts subject to model and availability." },
      { question: "Can I check stock on WhatsApp?", answer: "Yes. Send the brand, model, year and required part through our WhatsApp inquiry builder." },
      { question: "Do you support old-part matching?", answer: "Yes. Bring the old part or provide clear measurements and photos for counter assistance." },
    ],
  },
  {
    slug: "bike-spare-parts-sahatwar",
    name: "Sahatwar",
    priority: "0.8",
    title: "Bike Spare Parts Sahatwar | Retail & Wholesale | Est. 2016",
    description: "Bike spare parts for Sahatwar riders and garages. Visit Pandey Auto Centre near Maniyar Road in Bansdih or request WhatsApp stock checking.",
    h1: "Bike Spare Parts & Mechanic Supplies for Sahatwar",
    intro: "Sahatwar customers can use the Sahatwar–Reoti Road supply corridor for direct counter pickup and nearby local delivery.",
    corridor: "Sahatwar–Reoti Road",
    modelFocus: ["Pulsar 150 Clutch Plate", "Honda Shine 125 Brake Shoes", "Activa 6G Roller Kit", "FZ-S Chain Sprocket"],
    faqs: [
      { question: "Do you deliver bike parts to Sahatwar?", answer: "Local delivery and WhatsApp order pickup are available where the route can be served efficiently." },
      { question: "Can I check Pulsar 150 clutch parts?", answer: "Yes. Share the exact variant and old clutch plate photo for stock and fitment confirmation." },
      { question: "Are wholesale rates available?", answer: "Local garages and repeat buyers can request batch pricing for eligible orders." },
      { question: "What are store hours?", answer: "The counter is open Monday through Sunday from 8:00 AM to 6:00 PM IST." },
    ],
  },
  {
    slug: "bike-spare-parts-reoti",
    name: "Reoti",
    priority: "0.8",
    title: "Bike Spare Parts Reoti | Genuine Parts & Wholesale | Est. 2016",
    description: "Wholesale and retail bike parts for Reoti, including chain kits, clutch plates, batteries and filters. Direct counter service in Bansdih.",
    h1: "Genuine Bike Parts Supply for Reoti",
    intro: "Reoti-area riders and garages can source verified parts through our Sahatwar–Reoti corridor and receive practical fitment support.",
    corridor: "Sahatwar–Reoti Road",
    modelFocus: ["Classic 350 Oil Filter", "Splendor Plus Clutch Cable", "Pulsar 125 Brake Pad", "Activa 125 Battery"],
    faqs: [
      { question: "Can Reoti garages buy parts in bulk?", answer: "Yes. Wholesale batches can be checked for stock, brand, availability and pickup timing." },
      { question: "Do you have Classic 350 filters?", answer: "Common Classic 350 filters and model-specific variants are available according to stock." },
      { question: "Can I reserve a part before travel?", answer: "Yes. Send a WhatsApp inquiry before visiting to confirm availability and hold a sensible pickup window." },
      { question: "Is the business a physical store?", answer: "Yes. Pandey Auto Centre is a physical retail counter on Maniyar Road in Bansdih." },
    ],
  },
  {
    slug: "bike-spare-parts-maniyar",
    name: "Maniyar",
    priority: "0.8",
    title: "Bike Spare Parts Maniyar | Maniyar Road Counter | Est. 2016",
    description: "Bike spare parts near Maniyar, directly on Maniyar Road, Bansdih. Check stock for batteries, chains, oils and model-specific parts.",
    h1: "Bike Spare Parts on Maniyar Road",
    intro: "Use the Maniyar Road corridor for quick access to a real counter with in-store shopping and old-part inspection.",
    corridor: "Maniyar Road & Main Chowk",
    modelFocus: ["Jupiter 125 CVT Belt", "HF Deluxe Brake Shoe", "Apache RTR 160 Chain Kit", "Yamaha FZ-S Disc Pad"],
    faqs: [
      { question: "How close is the store to Maniyar?", answer: "The counter is on Maniyar Road in Bansdih, near Main Chowk, with direct walk-in access." },
      { question: "Can I bring an old part for comparison?", answer: "Yes. Old-part fitment consultation is an important part of our counter service." },
      { question: "Do you sell scooter belts and rollers?", answer: "We stock common scooter CVT belts and rollers for selected Honda, TVS, Suzuki and Yamaha models." },
      { question: "How can I confirm a part before visiting?", answer: "WhatsApp the model, year, part category and a clear photo or part number." },
    ],
  },
  {
    slug: "bike-spare-parts-sukhpura",
    name: "Sukhpura",
    priority: "0.8",
    title: "Bike Spare Parts Sukhpura | Genuine Parts & Mechanic Supply",
    description: "Sukhpura riders and garages can source genuine OEM and verified compatible bike parts, with counter pickup and local dispatch.",
    h1: "Bike Spare Parts and Garage Supply for Sukhpura",
    intro: "Sukhpura customers can reach Pandey Auto Centre for retail and wholesale supply, supported by old-part matching and WhatsApp stock checks.",
    corridor: "Sukhpura–Bansdih Road",
    modelFocus: ["Hunter 350 Brake Pad", "Burgman Street Belt", "CT 110X Chain Kit", "Shine 125 Spark Plug"],
    faqs: [
      { question: "Do you supply mechanic shops in Sukhpura?", answer: "Yes. Mechanic shops can request wholesale pricing and arranged morning pickup or dispatch." },
      { question: "Can I ask for multiple parts together?", answer: "Yes. Include each model and part in one WhatsApp message for a consolidated stock check." },
      { question: "Do you offer in-store pickup?", answer: "Confirmed WhatsApp orders can be collected at the Bansdih counter during opening hours." },
      { question: "Can you inspect a breakdown part?", answer: "On-site inspection may be discussed where feasible; direct counter inspection is also available." },
    ],
  },
];

