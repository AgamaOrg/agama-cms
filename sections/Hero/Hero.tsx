import Navbar from "@/components/ui/Navbar";
import HeroCopy from "./components/HeroCopy";
import HeroVisual from "./components/HeroVisual";

export default function Hero() {
	return (
		<section className="hero-shell">
			<div className="hero-map" aria-hidden="true" />

			<Navbar />

			<div className="hero-content">
				<HeroCopy />
				<HeroVisual />
			</div>
		</section>
	);
}
