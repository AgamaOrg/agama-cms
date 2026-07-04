import Hero from "@/components/section/Hero";
import Featured from "@/components/section/Featured";
import Testimony from "@/components/section/Testimony";
import ContactGreet from "@/components/section/Contact_greet";
import Footer from "@/components/section/Footer";
import Services from "@/components/section/Services";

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
