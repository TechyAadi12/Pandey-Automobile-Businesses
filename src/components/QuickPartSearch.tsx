"use client";

import { FormEvent, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { business } from "@/config/business";

const quickSearches = ["Engine parts", "Brake parts", "Batteries", "Scooter belts", "Engine oil"];

function sanitize(value: string) {
  return value.replace(/[<>{}\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 100);
}

export default function QuickPartSearch() {
  const [part, setPart] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const safePart = sanitize(part);
    const safeVehicle = sanitize(vehicle);

    if (safePart.length < 2) {
      setError("Enter a part or category to check availability.");
      return;
    }

    setError("");
    const message = [
      "Hello Pandey Auto Centre, please check availability.",
      `Part or category: ${safePart}`,
      ...(safeVehicle ? [`Bike model: ${safeVehicle}`] : []),
    ].join("\n");
    window.open(`${business.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/5 sm:p-4">
      <form onSubmit={submit} className="grid gap-2 sm:grid-cols-[1.3fr_1fr_auto]">
        <label className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 px-3 py-3 focus-within:border-orange-500">
          <Search size={19} className="shrink-0 text-slate-500" aria-hidden="true" />
          <span className="sr-only">Part name or category</span>
          <input
            value={part}
            onChange={(event) => setPart(event.target.value)}
            maxLength={100}
            placeholder="Search parts, e.g. Activa brake pads"
            className="min-w-0 flex-1 text-sm outline-none placeholder:text-slate-400"
          />
        </label>
        <label className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 px-3 py-3 focus-within:border-orange-500">
          <MapPin size={18} className="shrink-0 text-slate-500" aria-hidden="true" />
          <span className="sr-only">Bike model</span>
          <input
            value={vehicle}
            onChange={(event) => setVehicle(event.target.value)}
            maxLength={100}
            placeholder="Bike model (optional)"
            className="min-w-0 flex-1 text-sm outline-none placeholder:text-slate-400"
          />
        </label>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-black text-white transition hover:bg-orange-700">
          <Search size={17} aria-hidden="true" /> Check availability
        </button>
      </form>
      {error && <p className="px-2 pt-2 text-sm font-bold text-red-700" role="alert">{error}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-2 px-1 text-xs">
        <span className="font-bold text-slate-500">Popular:</span>
        {quickSearches.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPart(item)}
            className="rounded-full bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
