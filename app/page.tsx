import Hero from "@/sections/Hero/Hero";
import Services from "@/sections/Offer/Services";
import Featured from "@/sections/FeaturedProject/Featured";
import ContactGreet from "@/sections/ContactGreet/Contact_greet";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
      <Hero />
      <Services />
      <Featured />
      <ContactGreet />
      <Footer />
    </main>
  );
}
