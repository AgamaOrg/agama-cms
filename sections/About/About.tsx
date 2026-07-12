import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import AboutHero from "./components/Hero";
import OriginStory from "./components/OriginStory";
import AboutValues from "./components/Values";
import CuratedMinds from "./components/CuratedMinds";
import AboutCta from "./components/Cta";

export default function About() {
	return (
		<main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
			<div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
				<Navbar />
			</div>
			<AboutHero />
			<OriginStory />
			<AboutValues />
			<CuratedMinds />
			<AboutCta />
			<Footer />
		</main>
	);
}
