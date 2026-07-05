import Navbar from "@/components/common/Navbar";
import AboutHero from "@/sections/About/Hero";
import AboutValues from "@/sections/About/Values";
import CuratedMinds from "@/sections/About/CuratedMinds";
import AboutCta from "@/sections/About/Cta";
import AboutFooter from "@/sections/About/Footer";
import OriginStory from "@/sections/About/OriginStory";

export default function AboutPage() {
	return (
		<main className="bg-[color:var(--background)] text-[color:var(--foreground)]">
			<div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
				<Navbar />
			</div>
			<AboutHero />
			<OriginStory />
			<AboutValues />
			<CuratedMinds />
			<AboutCta />
			<AboutFooter />
		</main>
	);
}