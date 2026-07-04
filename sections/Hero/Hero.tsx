import Image from "next/image";
import Navbar from "../../components/common/Navbar";
import HeroCopy from "./components/HeroCopy";
import HeroVisual from "./components/HeroVisual";

export default function Hero() {
	return (
		<section className="hero-shell">
			<Image
				className="hero-map"
				src="/philippines.png"
				alt="Philippines map silhouette"
				width={720}
				height={920}
				priority
			/>

			<Navbar />

			<div className="hero-content">
				<HeroCopy />
				<HeroVisual />
			</div>
		</section>
	);
}
