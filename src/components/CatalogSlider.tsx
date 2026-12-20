"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Wrench } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { business } from "@/config/business";
import { PART_CATEGORIES } from "@/data/catalog";

type PartCategory = (typeof PART_CATEGORIES)[number];

export default function CatalogSlider({ categories }: { categories: readonly PartCategory[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const updateControls = () => {
      setCanGoBack(slider.scrollLeft > 2);
      setCanGoForward(slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 2);
    };

    updateControls();
    slider.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    return () => {
      slider.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, []);

  function moveSlider(direction: -1 | 1) {
    const slider = sliderRef.current;
    if (!slider) return;
    const card = slider.querySelector<HTMLElement>("[data-catalog-card]");
    slider.scrollBy({
      left: direction * ((card?.offsetWidth ?? 280) + 16),
      behavior: "smooth",
    });
  }

  return (
    <div>
      <div className="mb-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => moveSlider(-1)}
          disabled={!canGoBack}
          aria-label="Show previous part categories"
          className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={19} />
        </button>
        <button
          type="button"
          onClick={() => moveSlider(1)}
          disabled={!canGoForward}
          aria-label="Show more part categories"
          className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={19} />
        </button>
      </div>
      <div
        ref={sliderRef}
        id="part-category-slider"
        role="region"
        aria-label="Spare part categories"
        tabIndex={0}
        className="catalog-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
      >
        {categories.map((category) => (
          <article
            key={category.name}
            data-catalog-card
            className="group w-[82vw] max-w-[290px] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg sm:w-[280px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-white">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 640px) 82vw, 280px"
                className="scale-[1.03] object-contain transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-black">{category.name}</h3>
                <Wrench className="mt-0.5 shrink-0 text-orange-600" size={19} />
              </div>
              <p className="mt-1.5 text-xs leading-5 text-slate-600">{category.items}</p>
              <p className="mt-2 text-xs font-black text-slate-950">Indicative range: {category.range}</p>
              <a
                href={`${business.whatsapp}?text=${encodeURIComponent(`Hello Pandey Auto Centre, please check availability in ${category.name}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-800 transition hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700"
              >
                Check availability
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-1 text-right text-xs text-slate-500">Scroll or use the arrows to view all categories</p>
    </div>
  );
}
