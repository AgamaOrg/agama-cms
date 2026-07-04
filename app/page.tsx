import Hero from "@/sections/Hero/Hero";
import Featured from "@/sections/FeaturedProject/Featured";
import Testimony from "@/sections/Trust/Testimony";
import ContactGreet from "@/sections/ContactGreet/Contact_greet";
import Footer from "@/components/common/Footer";
import Services from "@/sections/Offer/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Featured />
      <Testimony />
      <ContactGreet />
      <Footer />
    </>
  );
}
