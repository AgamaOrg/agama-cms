import { pillRects } from "./heroPills";

export default function HeroVisual() {
	return (
		<div className="hero-collage-wrap" aria-hidden="true">
			<svg
				className="hero-collage-svg hero-anim hero-anim--visual"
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

			<span className="dot dot-green hero-anim hero-anim--dot-1" />
			<span className="dot dot-blue hero-anim hero-anim--dot-2" />
			<span className="dot dot-orange-1 hero-anim hero-anim--dot-3" />
			<span className="dot dot-orange-2 hero-anim hero-anim--dot-4" />
		</div>
	);
}