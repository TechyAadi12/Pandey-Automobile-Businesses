"use client";

import Link from "next/link";
import { Clock3, MapPin, Menu, MessageCircle, Phone, Search, Wrench, X } from "lucide-react";
import { useState } from "react";
import { business } from "@/config/business";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 text-slate-950 shadow-sm backdrop-blur">
      <div className="hidden bg-slate-950 text-slate-200 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">
          <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
            <MapPin size={13} className="text-orange-400" />
            {business.address.street}, {business.address.locality}
          </a>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={13} className="text-orange-400" />
              Open daily · 8:00 AM–6:00 PM IST
            </span>
            <span className="text-slate-500">|</span>
            <a href={`tel:${business.phones.primaryTel}`} className="font-semibold transition hover:text-white">{business.phones.primary}</a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-orange-400 shadow-sm">
            <Wrench size={21} strokeWidth={2.5} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-black leading-tight tracking-tight sm:text-lg">
              <span className="text-orange-600">PANDEY</span> AUTO CENTRE
            </span>
            <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:block">
              Two-wheeler parts · Bansdih
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <Link href="/#quick-search" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">
            <Search size={16} /> Find a part
          </Link>
          <Link href="/#catalog" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">Parts catalog</Link>
          <Link href="/#brands" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">Bike brands</Link>
          <Link href="/#locations" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">Locations</Link>
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a href={business.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50">
            <MessageCircle size={17} className="text-emerald-700" />
            <span className="hidden xl:inline">WhatsApp</span>
          </a>
          <a href={`tel:${business.phones.primaryTel}`} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-black text-white shadow-sm transition hover:bg-orange-700">
            <Phone size={16} /> <span className="hidden md:inline">Call counter</span><span className="md:hidden">Call</span>
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-slate-200 p-2 text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link className="rounded-lg px-3 py-3 text-sm font-bold hover:bg-slate-100" href="/#quick-search" onClick={() => setOpen(false)}>Find a part</Link>
            <Link className="rounded-lg px-3 py-3 text-sm font-bold hover:bg-slate-100" href="/#catalog" onClick={() => setOpen(false)}>Parts catalog</Link>
            <Link className="rounded-lg px-3 py-3 text-sm font-bold hover:bg-slate-100" href="/#brands" onClick={() => setOpen(false)}>Bike brands</Link>
            <Link className="rounded-lg px-3 py-3 text-sm font-bold hover:bg-slate-100" href="/#locations" onClick={() => setOpen(false)}>Service locations</Link>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
              <a href={business.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-3 text-sm font-bold">
                <MessageCircle size={17} className="text-emerald-700" /> WhatsApp
              </a>
              <a href={`tel:${business.phones.primaryTel}`} className="flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-3 py-3 text-sm font-bold text-white">
                <Phone size={17} /> Call counter
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
