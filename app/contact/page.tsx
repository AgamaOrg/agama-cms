import type { Metadata } from "next";
import Contact from "@/sections/Contact/Contact";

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
  return <Contact />;
}
