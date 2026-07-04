import Image from "next/image";
import Navbar from "./Navbar";

const pillRects = [
	{ id: "pill-1", x: 168, y: 30, width: 196, height: 128 },
	{ id: "pill-2", x: 328, y: 70, width: 254, height: 172 },
	{ id: "pill-3", x: 60, y: 170, width: 354, height: 188 },
	{ id: "pill-4", x: 354, y: 206, width: 234, height: 282 },
	{ id: "pill-5", x: 22, y: 356, width: 348, height: 186 },
	{ id: "pill-6", x: 258, y: 462, width: 276, height: 170 },
];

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
				<div className="hero-copy">
					<h1>
						Basta
						<br />
						Taglineee
						<br />
						Dito
						<br />
						Ahhh
					</h1>

					<p>
						CTA questions here blablablablabablbalblbabalbab
						<br />
						lalbblata blablablalbalbla
					</p>

					<a className="hero-start-button" href="#">
						<Image
							src="/icons/megaphone_icon.png"
							alt="Megaphone"
							width={16}
							height={16}
						/>
						Start a project
					</a>
				</div>

				<div className="hero-collage-wrap" aria-hidden="true">
					<svg
						className="hero-collage-svg"
						viewBox="0 0 620 640"
						role="presentation"
					>
						<defs>
							<clipPath id="hero-pills-clip">
								{pillRects.map((pill) => {
									const centerX = pill.x + pill.width / 2;
									const centerY = pill.y + pill.height / 2;

									return (
										<rect
											key={pill.id}
											x={pill.x}
											y={pill.y}
											width={pill.width}
											height={pill.height}
											rx="76"
											transform={`rotate(-36 ${centerX} ${centerY})`}
										/>
									);
								})}
							</clipPath>
						</defs>

						<image
							href="/agama-photos/agama-cover.png"
							x="-24"
							y="-28"
							width="700"
							height="720"
							preserveAspectRatio="xMidYMid slice"
							clipPath="url(#hero-pills-clip)"
						/>
					</svg>

					<span className="dot dot-green" />
					<span className="dot dot-blue" />
					<span className="dot dot-orange-1" />
					<span className="dot dot-orange-2" />
				</div>
			</div>
		</section>
	);
}
