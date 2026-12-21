import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin, PackageCheck, ShieldCheck, Truck, Wrench } from "lucide-react";
import { business } from "@/config/business";
import { PART_CATEGORIES } from "@/data/catalog";
import { ACTIVE_LOCATIONS } from "@/data/locations";
import BrandExplorer from "@/components/BrandExplorer";
import WhatsAppInquiryForm from "@/components/WhatsAppInquiryForm";
import StoreStatusBadge from "@/components/StoreStatusBadge";
import QuickPartSearch from "@/components/QuickPartSearch";
import CatalogSlider from "@/components/CatalogSlider";
import { homepageSchema, JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Genuine Bike Spare Parts in Bansdih & Ballia",
  description: "Pandey Auto Centre, Est. January 2016. Genuine OEM and verified aftermarket bike spare parts, wholesale mechanic supply and fitment help in Bansdih, Ballia.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={homepageSchema()} />
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-100 via-white to-slate-100">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 h-96 w-96 rounded-full border-[3rem] border-white/80" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-9 md:py-12 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.15em] text-slate-600">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Local two-wheeler parts · Bansdih
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.12] tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              Genuine parts. <span className="text-orange-600">A better fit.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Find two-wheeler spares by part or bike model, then confirm availability with our Bansdih counter.
              Retail, wholesale and old-part fitment guidance—all in one place.
            </p>
            <div className="mt-4"><StoreStatusBadge /></div>
            <div id="quick-search" className="mt-5 max-w-5xl scroll-mt-32">
              <QuickPartSearch />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-orange-700">
                <MapPin size={14} className="text-orange-600" /> Maniyar Road, Near Main Chowk, Bansdih 277202
              </a>
              <span>Est. January 2016</span>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-500">Your local parts counter</p>
                <h2 className="mt-1 text-lg font-black text-slate-950">{business.name}</h2>
              </div>
              <span className="rounded-xl bg-slate-100 p-3 text-orange-600"><Wrench size={23} /></span>
            </div>
            <div className="space-y-4 p-5">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-orange-600 shadow-sm"><MapPin size={19} /></span>
                  <div>
                    <p className="text-sm font-black text-slate-900">Visit for in-person help</p>
                    <p className="mt-0.5 text-xs leading-5 text-slate-600">{business.address.street}<br />{business.address.locality}, {business.address.postalCode}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 px-1">
                <Clock3 size={18} className="mt-0.5 shrink-0 text-orange-600" />
                <div><p className="text-sm font-bold text-slate-900">Store hours</p><p className="mt-0.5 text-xs text-slate-600">{business.openingHours}</p></div>
              </div>
              <div className="flex items-start gap-3 px-1">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-orange-600" />
                <div><p className="text-sm font-bold text-slate-900">Fitment guidance</p><p className="mt-0.5 text-xs text-slate-600">Bring your old part for a closer comparison.</p></div>
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-4">
                <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 px-3 py-2.5 text-xs font-black text-slate-800 transition hover:bg-slate-50">
                  Directions <ArrowUpRight size={14} />
                </a>
                <a href={`tel:${business.phones.primaryTel}`} className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-3 py-2.5 text-xs font-black text-white transition hover:bg-slate-800">
                  Call the counter
                </a>
              </div>
            </div>
          </aside>

          <div className="grid gap-2 border-t border-slate-200 pt-4 sm:grid-cols-3 lg:col-span-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><PackageCheck size={17} className="shrink-0 text-orange-600" /> Six core parts categories</div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><ShieldCheck size={17} className="shrink-0 text-orange-600" /> Old-part matching support</div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600"><Truck size={17} className="shrink-0 text-orange-600" /> Pickup & local dispatch</div>
          </div>
        </div>
      </section>

      <section id="brands" className="py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-black uppercase tracking-wider text-orange-600">Supported makes</p><h2 className="mt-1 text-2xl font-black">Shop by bike brand</h2></div>
            <span className="text-sm text-slate-500">7 brands · Popular models</span>
          </div>
          <div className="mt-4"><BrandExplorer /></div>
        </div>
      </section>

      <section id="catalog" className="border-y border-slate-200 bg-slate-50 py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-orange-600">Parts directory</p>
              <h2 className="mt-1 text-2xl font-black">Browse spare parts</h2>
            </div>
            <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-amber-900">Catalog Updated: {business.catalogFreshness}</span>
          </div>
          <div className="mt-5">
            <CatalogSlider categories={PART_CATEGORIES} />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-100 py-8 text-slate-950 md:py-9">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black">Wholesale supply for local mechanics</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">Ask about bulk rates, batch verification and morning pickup for local garages.</p>
          </div>
          <a href={`${business.whatsapp}?text=${encodeURIComponent("Hello, I am a mechanic/garage owner. Please share wholesale availability and rates.")}`} target="_blank" rel="noreferrer" className="rounded-lg bg-slate-950 px-5 py-3 text-center text-sm font-black text-white">Request wholesale rates</a>
        </div>
      </section>

      <section id="enquiry-form" className="scroll-mt-24 py-10 md:py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-orange-600">Need a specific item?</p>
            <h2 className="mt-1 text-2xl font-black">Send a detailed stock request</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Share your bike model and part details. We’ll format them into a WhatsApp inquiry for the counter.</p>
            <div className="mt-4 flex items-center gap-3 text-sm font-bold"><Truck className="text-orange-600" size={19} /> In-store pickup · Local delivery · Wholesale dispatch</div>
          </div>
          <WhatsAppInquiryForm />
        </div>
      </section>

      <section id="locations" className="border-y border-slate-200 bg-white py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-black uppercase tracking-wider text-orange-600">Local directory</p><h2 className="mt-1 text-2xl font-black">Serving Ballia district</h2></div>
            <span className="text-sm text-slate-500">Visit our Bansdih counter</span>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ACTIVE_LOCATIONS.map((location) => (
              <Link key={location.slug} href={`/${location.slug}/`} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-orange-500 hover:shadow-sm">
                <h3 className="font-black">{location.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{location.corridor}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
