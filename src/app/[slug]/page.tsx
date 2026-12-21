import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "@/config/business";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ACTIVE_LOCATIONS.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = ACTIVE_LOCATIONS.find((item) => item.slug === slug);
  if (!location) return {};
  return {
    title: location.title,
    description: location.description,
    alternates: { canonical: `/${location.slug}/` },
    openGraph: { title: location.title, description: location.description, locale: "en_IN", type: "website" },
    twitter: { card: "summary" },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const location = ACTIVE_LOCATIONS.find((item) => item.slug === slug);
  if (!location) notFound();

  const schema = [
    {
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
      areaServed: [location.name, "Ballia district"],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "18:00",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pandeyautocentre.in/" },
        { "@type": "ListItem", position: 2, name: location.name, item: `https://pandeyautocentre.in/${location.slug}/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: location.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <main>
      {schema.map((data, position) => <JsonLd key={position} data={data} />)}
      <section className="bg-gradient-to-br from-white to-slate-100 py-14 text-slate-950">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-bold text-orange-600">Est. January 2016 • 10+ Years in Bansdih</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black md:text-5xl">{location.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-600">{location.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`tel:${business.phones.primaryTel}`} className="rounded-lg bg-orange-600 px-5 py-3 font-black">Call Counter</a>
            <a
              href={`/?${new URLSearchParams({ part: `Stock availability request for ${location.name}` }).toString()}#enquiry-form`}
              className="rounded-lg bg-amber-400 px-5 py-3 font-black text-slate-950"
            >
              Check availability
            </a>
          </div>
        </div>
      </section>

      <nav className="overflow-x-auto border-b border-slate-200 bg-white" aria-label="Neighboring locations">
        <div className="mx-auto flex min-w-max max-w-7xl items-center gap-2 px-4 py-3 text-sm">
          {ACTIVE_LOCATIONS.map((item) => (
            <Link key={item.slug} href={`/${item.slug}/`} className={item.slug === location.slug ? "rounded-full bg-slate-950 px-3 py-2 font-bold text-white" : "rounded-full border border-slate-300 px-3 py-2"}>
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2">
          <div>
            <p className="font-bold text-orange-600">{location.corridor}</p>
            <h2 className="mt-2 text-3xl font-black">Popular Model Parts in {location.name}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {location.modelFocus.map((model) => (
                <li key={model} className="rounded-xl border border-slate-200 bg-white p-4 font-bold">{model}</li>
              ))}
            </ul>
            {location.slug === "two-wheeler-spare-parts-ballia" && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <article className="rounded-xl border border-slate-200 bg-slate-100 p-5"><h3 className="font-black">Tikhampur</h3><p className="mt-2 text-sm text-slate-600">Parts supply along Station Road and the Tikhampur corridor.</p></article>
                <article className="rounded-xl border border-slate-200 bg-slate-100 p-5"><h3 className="font-black">Bahadurpur</h3><p className="mt-2 text-sm text-slate-600">Wholesale and retail counter access with WhatsApp stock confirmation.</p></article>
              </div>
            )}
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-100 p-6 text-slate-950">
            <h2 className="text-2xl font-black">Physical Counter Verification</h2>
            <p className="mt-3 text-slate-600">Unlike distant directory listings in Patna, Varanasi, Deoria or Azamgarh, our shop is physically located on Maniyar Road, Near Main Chowk, Bansdih 277202.</p>
            <p className="mt-5 font-bold">Cash • UPI • Google Pay • PhonePe • Paytm</p>
            <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-lg bg-amber-400 px-5 py-3 font-black text-slate-950">Get Directions</a>
          </aside>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black">Frequently Asked Questions</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {location.faqs.map((faq) => (
              <details key={faq.question} className="py-4">
                <summary className="cursor-pointer font-black">{faq.question}</summary>
                <p className="mt-3 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
