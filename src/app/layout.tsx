import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://pandeyautocentre.in"),
  title: {
    default: "Pandey Auto Centre | Genuine Bike Spare Parts in Bansdih",
    template: "%s | Pandey Auto Centre",
  },
  description: "Genuine OEM and verified aftermarket two-wheeler spare parts, wholesale mechanic supplies and fitment support in Bansdih, Ballia.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Pandey Auto Centre | Bansdih, Ballia",
    description: "Authentic two-wheeler spare parts and service counter.",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full bg-white text-slate-900">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
