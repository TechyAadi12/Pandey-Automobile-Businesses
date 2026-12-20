"use client";

import { useEffect, useState } from "react";

export default function StoreStatusBadge() {
  const [status, setStatus] = useState("Checking IST status");

  useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
      const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);
      const minutes = hour * 60 + minute;
      setStatus(minutes >= 480 && minutes < 1080 ? "Open Now" : "Opens at 8:00 AM IST");
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-700">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        {status}
      </span>
      <span className="text-slate-600">WhatsApp Desk Active 24/7</span>
    </div>
  );
}
