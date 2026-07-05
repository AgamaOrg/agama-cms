export default function BlogHero() {
	return (
		<section className="blog-hero-shell" aria-labelledby="blog-hero-title">
			<span className="blog-hero-dot blog-hero-dot--1" aria-hidden="true" />
			<span className="blog-hero-dot blog-hero-dot--2" aria-hidden="true" />
			<span className="blog-hero-dot blog-hero-dot--3" aria-hidden="true" />

			<div className="blog-hero-inner">
				<p className="blog-hero-eyebrow">AGAMA JOURNAL</p>
				<h1 id="blog-hero-title" className="blog-hero-title">
					Stories &amp; Insights
				</h1>
				<p className="blog-hero-subtitle">
					Thoughts on photography, design, and the art of visual storytelling
					through the lens of our studio.
				</p>

				<div className="blog-hero-categories" role="group" aria-label="Filter by category">
					{["All", "Photography", "Design", "Branding", "Process", "Insights"].map(
						(cat) => (
							<button
								key={cat}
								type="button"
								className={`blog-hero-chip${cat === "All" ? " blog-hero-chip--active" : ""}`}
							>
								{cat}
							</button>
						),
					)}
				</div>
			</div>
		</section>
	);
}
