import Navbar from "@/components/common/Navbar";
import Hero from "@/sections/Hero/Hero";
import Services from "@/sections/Offer/Services";
import Featured from "@/sections/FeaturedProject/Featured";
import Testimony from "@/sections/Trust/Testimony";
import ContactGreet from "@/sections/ContactGreet/Contact_greet";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <main className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6 bg-[#fcf9f8]">
        <Navbar />
      </div>
      <Hero />
      <Services />
      <Featured />
      <Testimony />
      <ContactGreet />
      <Footer />
    </main>
  );
}
