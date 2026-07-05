import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import ContactHero from "@/sections/Contact/ContactHero";
import ContactGrid from "@/sections/Contact/ContactGrid";
import ParallaxQuote from "@/sections/Contact/ParallaxQuote";
import ContactFooter from "@/sections/Contact/ContactFooter";

export const metadata: Metadata = {
  title: "Contact — AGAMA Studio",
  description:
    "Get in touch with AGAMA Studio. We're a Berlin-based creative studio crafting brands, digital products, and experiences that leave a mark.",
  openGraph: {
    title: "Contact — AGAMA Studio",
    description: "Let's build something bold together.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="contact-page-shell">
      {/* Navbar wrapper matching all other pages exactly */}
      <div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
        <Navbar />
      </div>

      {/* Hero */}
      <ContactHero />

      {/* 2-column grid: form + info */}
      <ContactGrid />

      {/* Parallax quote band */}
      <ParallaxQuote />

      {/* Contact-specific footer */}
      <ContactFooter />
    </main>
  );
}
