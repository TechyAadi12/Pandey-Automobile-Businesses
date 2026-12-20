"use client";

import { useState } from "react";
import { BRANDS } from "@/data/catalog";

export default function BrandExplorer() {
  const [active, setActive] = useState(0);
  const brand = BRANDS[active];

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Two-wheeler brands">
        {BRANDS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
            className={`shrink-0 rounded-full px-4 py-2 font-bold ${active === index ? "bg-slate-950 text-white" : "border border-slate-300 bg-white text-slate-700"}`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="tabpanel">
        {brand.models.map((model) => (
          <div key={model} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800">
            {model}
          </div>
        ))}
      </div>
    </div>
  );
}
