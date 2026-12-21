"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { BRANDS, PART_CATEGORIES } from "@/data/catalog";
import { business } from "@/config/business";

const clean = (value: string) => value.replace(/[<>{}]/g, "").replace(/\s+/g, " ").trim().slice(0, 500);

export default function WhatsAppInquiryForm() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const formElement = formRef.current;
    if (!formElement) return;

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = clean(params.get("category") ?? "");
    const modelField = formElement.elements.namedItem("model");
    const categoryField = formElement.elements.namedItem("category");
    const partField = formElement.elements.namedItem("part");

    if (modelField instanceof HTMLInputElement) modelField.value = clean(params.get("model") ?? "").slice(0, 100);
    if (categoryField instanceof HTMLSelectElement && PART_CATEGORIES.some((item) => item.name === requestedCategory)) {
      categoryField.value = requestedCategory;
    }
    if (partField instanceof HTMLTextAreaElement) partField.value = clean(params.get("part") ?? "");
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const form = new FormData(event.currentTarget);
    const name = clean(String(form.get("name") ?? ""));
    const phone = clean(String(form.get("phone") ?? ""));
    const brand = clean(String(form.get("brand") ?? ""));
    const requestedModel = clean(String(form.get("model") ?? ""));
    const requestedCategory = clean(String(form.get("category") ?? ""));
    const requestedPart = clean(String(form.get("part") ?? ""));
    const urgency = clean(String(form.get("urgency") ?? ""));

    if (!name || !/^\d{10}$/.test(phone)) {
      setError("Enter a full name and a valid 10-digit mobile number.");
      return;
    }
    if (!brand || !requestedModel || !requestedCategory || !requestedPart) {
      setError("Please complete the brand, model, part category and required part fields.");
      return;
    }

    const message = [
      "Hello Pandey Auto Centre,",
      `Name: ${name}`,
      `Mobile/WhatsApp: ${phone}`,
      `Brand: ${brand}`,
      `Model & Approx. Year: ${requestedModel}`,
      `Part Category: ${requestedCategory}`,
      `Required Part/Symptom: ${requestedPart}`,
      `Urgency: ${urgency}`,
    ].join("\n");
    setSuccess("Opening WhatsApp...");
    window.open(`${business.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form ref={formRef} onSubmit={submit} className="grid gap-4 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-2" noValidate>
      <label className="text-sm font-bold">Full Name
        <input name="name" required minLength={2} maxLength={80} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" />
      </label>
      <label className="text-sm font-bold">10-digit Mobile/WhatsApp
        <input name="phone" inputMode="numeric" pattern="[0-9]{10}" required maxLength={10} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" />
      </label>
      <label className="text-sm font-bold">Two-Wheeler Brand
        <select name="brand" required className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3">
          <option value="">Select brand</option>
          {BRANDS.map((brand) => <option key={brand.name}>{brand.name}</option>)}
        </select>
      </label>
      <label className="text-sm font-bold">Model & Approx. Year
        <input name="model" required maxLength={100} placeholder="Example: Activa 6G, 2022" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" />
      </label>
      <label className="text-sm font-bold">Part Category
        <select name="category" required className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3">
          <option value="">Select category</option>
          {PART_CATEGORIES.map((item) => <option key={item.name}>{item.name}</option>)}
        </select>
      </label>
      <label className="text-sm font-bold">Urgency
        <select name="urgency" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3">
          <option>Standard: 1–2 days</option>
          <option>Urgent: Need today</option>
          <option>Vehicle breakdown</option>
        </select>
      </label>
      <label className="text-sm font-bold md:col-span-2">Required Part / Symptom
        <textarea name="part" required maxLength={500} rows={4} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" />
      </label>
      {error && <p className="font-bold text-red-700 md:col-span-2" role="alert">{error}</p>}
      {success && <p className="font-bold text-emerald-700 md:col-span-2" role="status">{success}</p>}
      <button type="submit" className="rounded-lg bg-orange-600 px-5 py-4 font-black text-white md:col-span-2">
        Check Stock on WhatsApp
      </button>
    </form>
  );
}
