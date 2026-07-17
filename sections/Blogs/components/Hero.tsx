"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function BlogHero({
	activeCategory,
	onCategoryChange,
	categories,
}: {
	activeCategory: string;
	onCategoryChange: (category: string) => void;
	categories: string[];
}) {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			className={`blog-hero-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
			aria-labelledby="blog-hero-title"
		>
			<span className="blog-hero-dot blog-hero-dot--1" aria-hidden="true" />
			<span className="blog-hero-dot blog-hero-dot--2" aria-hidden="true" />
			<span className="blog-hero-dot blog-hero-dot--3" aria-hidden="true" />

			<div className="blog-hero-inner">
				<div className="sr-child sr-child--1">
					<p className="blog-hero-eyebrow">AGAMA JOURNAL</p>
				</div>
				<div className="sr-child sr-child--2">
					<h1 id="blog-hero-title" className="blog-hero-title">
						Stories &amp; Insights
					</h1>
				</div>
				<div className="sr-child sr-child--3">
					<p className="blog-hero-subtitle">
						Thoughts on photography, design, and the art of visual storytelling
						through the lens of our studio.
					</p>
				</div>

				<div className="blog-hero-categories sr-child sr-child--4" role="group" aria-label="Filter by category">
					{categories.map((cat) => (
						<button
							key={cat}
							type="button"
							className={`blog-hero-chip${cat === activeCategory ? " blog-hero-chip--active" : ""}`}
							onClick={() => onCategoryChange(cat)}
							aria-pressed={cat === activeCategory}
						>
							{cat}
						</button>
					))}
				</div>
			</div>
		</section>
	);
}
