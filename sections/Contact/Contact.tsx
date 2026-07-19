import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import ContactHero from "./components/ContactHero";
import ContactGrid from "./components/ContactGrid";
import ParallaxQuote from "./components/ParallaxQuote";

export default function Contact() {
	return (
		<main className="contact-page-shell">
			<div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
				<Navbar />
			</div>

			<ContactHero />

			<ContactGrid />

			<ParallaxQuote />

			<Footer />
		</main>
	);
}
