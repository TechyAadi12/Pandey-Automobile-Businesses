import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { ACTIVE_LOCATIONS } from "@/data/locations";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 md:pt-10">
        <section className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-orange-600">Pandey Auto Centre · Bansdih</p>
            <h2 className="mt-1 text-xl font-black text-slate-950">Need help finding the right part?</h2>
            <p className="mt-1 text-sm text-slate-600">Call the counter or send your bike and part details on WhatsApp.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`tel:${business.phones.primaryTel}`} className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800">
              <Phone size={17} /> Call counter
            </a>
            <a href={business.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#1f9d55] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#178446]">
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </section>

        <div className="grid gap-8 border-b border-slate-300 py-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="text-lg font-black tracking-tight text-slate-950">
              <span className="text-orange-600">PANDEY</span> AUTO CENTRE
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-6">{business.tagline}</p>
            <p className="mt-3 text-xs font-bold text-slate-500">{business.foundingLabel} · {business.experienceLabel}</p>
            <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-orange-700">
              Get directions <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-950">Visit the counter</h2>
            <p className="mt-3 flex items-start gap-2 text-sm leading-6">
              <MapPin size={17} className="mt-1 shrink-0 text-orange-600" />
              <span>{business.address.street}<br />{business.address.locality}, {business.address.region}<br />{business.address.postalCode}</span>
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm leading-6">
              <Clock3 size={17} className="mt-1 shrink-0 text-orange-600" />
              <span>{business.openingHours}</span>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-950">Contact & browse</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a className="font-semibold hover:text-orange-700" href={`tel:${business.phones.primaryTel}`}>{business.phones.primary}</a></li>
              <li><Link className="hover:text-orange-700" href="/#catalog">Browse parts catalog</Link></li>
              <li><Link className="hover:text-orange-700" href="/#brands">Browse bike brands</Link></li>
              <li><Link className="hover:text-orange-700" href="/#locations">Service locations</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-950">Ballia service areas</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {ACTIVE_LOCATIONS.map((location) => (
                <li key={location.slug}><Link className="hover:text-orange-700" href={`/${location.slug}/`}>{location.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>{business.name} · Authentic two-wheeler parts and local counter service</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-600">Payments accepted</span>
            {business.paymentAccepted.map((payment) => (
              <span key={payment} className="rounded-full border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700">{payment}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
