"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface BlogPost {
	title: string;
	excerpt: string;
	category: string;
	author: string;
	date: string;
	gradient: string;
	dotColor: string;
	labelColor: string;
	initials: string;
}

const posts: BlogPost[] = [
	{
		title: "The Art of Visual Storytelling Through a Lens",
		excerpt:
			"Exploring how composition, light, and emotion come together to create narratives that linger long after the shutter clicks.",
		category: "Photography",
		author: "Maria Santos",
		date: "Jun 12, 2026",
		gradient: "linear-gradient(135deg, #f5a341 0%, #f7c948 50%, #ffd966 100%)",
		dotColor: "#ffd966",
		labelColor: "#f5a341",
		initials: "MS",
	},
	{
		title: "Designing With Intent: Why Every Pixel Matters",
		excerpt:
			"A deep dive into our design philosophy — where minimalism meets meaning in every project we craft.",
		category: "Design",
		author: "James Reyes",
		date: "May 28, 2026",
		gradient: "linear-gradient(135deg, #39a6f7 0%, #5bc0ff 50%, #8ad4ff 100%)",
		dotColor: "#8ad4ff",
		labelColor: "#39a6f7",
		initials: "JR",
	},
	{
		title: "Behind the Scenes of a Brand Launch Campaign",
		excerpt:
			"From mood boards to final deliverables — an inside look at how we brought a brand identity to life.",
		category: "Branding",
		author: "Cathy Lim",
		date: "May 10, 2026",
		gradient: "linear-gradient(135deg, #3bc72a 0%, #6ee85e 50%, #9cf58e 100%)",
		dotColor: "#9cf58e",
		labelColor: "#3bc72a",
		initials: "CL",
	},
	{
		title: "Finding Light in Unexpected Places",
		excerpt:
			"Sometimes the best shots come from the most ordinary moments. Here is how we stay inspired every day.",
		category: "Photography",
		author: "Nick Cruz",
		date: "Apr 22, 2026",
		gradient: "linear-gradient(135deg, #f5a341 0%, #e07a5f 50%, #c06c84 100%)",
		dotColor: "#c06c84",
		labelColor: "#f5a341",
		initials: "NC",
	},
	{
		title: "The Tools That Power Our Creative Workflow",
		excerpt:
			"A candid roundup of the cameras, software, and gear we rely on to deliver consistent quality.",
		category: "Process",
		author: "Gladwin Tan",
		date: "Apr 5, 2026",
		gradient: "linear-gradient(135deg, #7c5cbf 0%, #a78bfa 50%, #c4b5fd 100%)",
		dotColor: "#c4b5fd",
		labelColor: "#7c5cbf",
		initials: "GT",
	},
	{
		title: "Why Authenticity Always Wins in Visual Content",
		excerpt:
			"In a world of filters and polish, raw honesty cuts through the noise. Here is why we lean into the real.",
		category: "Insights",
		author: "Hani Reyes",
		date: "Mar 18, 2026",
		gradient: "linear-gradient(135deg, #e05a7a 0%, #f472b6 50%, #f9a8d4 100%)",
		dotColor: "#f9a8d4",
		labelColor: "#e05a7a",
		initials: "HR",
	},
];

function CardDots({ color }: { color: string }) {
	return (
		<>
			<span
				className="blog-card-dot"
				style={{
					top: "18%",
					right: "22%",
					width: 14,
					height: 14,
					background: color,
					opacity: 0.4,
				}}
			/>
			<span
				className="blog-card-dot"
				style={{
					bottom: "22%",
					left: "16%",
					width: 22,
					height: 22,
					background: color,
					opacity: 0.25,
				}}
			/>
			<span
				className="blog-card-dot"
				style={{
					top: "40%",
					right: "36%",
					width: 8,
					height: 8,
					background: color,
					opacity: 0.5,
				}}
			/>
		</>
	);
}

function FeaturedDots({ color }: { color: string }) {
	return (
		<>
			<span
				className="blog-card-dot"
				style={{
					top: "15%",
					right: "28%",
					width: 24,
					height: 24,
					background: color,
					opacity: 0.3,
				}}
			/>
			<span
				className="blog-card-dot"
				style={{
					bottom: "30%",
					left: "20%",
					width: 36,
					height: 36,
					background: color,
					opacity: 0.2,
				}}
			/>
			<span
				className="blog-card-dot"
				style={{
					top: "50%",
					left: "50%",
					width: 12,
					height: 12,
					background: color,
					opacity: 0.35,
				}}
			/>
			<span
				className="blog-card-dot"
				style={{
					bottom: "18%",
					right: "18%",
					width: 16,
					height: 16,
					background: "rgba(255,255,255,0.15)",
				}}
			/>
		</>
	);
}

function BlogCard({
	post,
	index,
}: {
	post: BlogPost;
	index: number;
}) {
	const isFeatured = index === 0;

	if (isFeatured) {
		return (
			<article className="blog-card blog-card--featured">
				<div className="blog-card-visual" style={{ background: post.gradient }}>
					<FeaturedDots color={post.dotColor} />
				</div>
				<div className="blog-card-body">
					<span
						className="blog-card-label"
						style={{ background: post.labelColor }}
					>
						{post.category}
					</span>
					<h3 className="blog-card-title blog-card-title--lg">{post.title}</h3>
					<p className="blog-card-excerpt">{post.excerpt}</p>
					<div className="blog-card-meta">
						<div
							className="blog-card-avatar"
							style={{ background: post.labelColor }}
						>
							{post.initials}
						</div>
						<div className="blog-card-author-date">
							<span className="blog-card-author">{post.author}</span>
							<span className="blog-card-date">{post.date}</span>
						</div>
					</div>
					<a href="#" className="blog-card-read">
						Read article
						<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
							<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</a>
				</div>
			</article>
		);
	}

	return (
		<article className="blog-card">
			<div className="blog-card-visual" style={{ background: post.gradient }}>
				<CardDots color={post.dotColor} />
			</div>
			<div className="blog-card-body">
				<span
					className="blog-card-label"
					style={{ background: post.labelColor }}
				>
					{post.category}
				</span>
				<h3 className="blog-card-title">{post.title}</h3>
				<p className="blog-card-excerpt">{post.excerpt}</p>
				<div className="blog-card-meta">
					<div
						className="blog-card-avatar"
						style={{ background: post.labelColor }}
					>
						{post.initials}
					</div>
					<div className="blog-card-author-date">
						<span className="blog-card-author">{post.author}</span>
						<span className="blog-card-date">{post.date}</span>
					</div>
				</div>
				<a href="#" className="blog-card-read">
					Read article
					<svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
						<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</a>
			</div>
		</article>
	);
}

export default function PostList() {
	const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={sectionRef}
			className={`blog-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
			aria-label="Blog posts"
		>
			<div className="blog-inner">
				<div className="blog-header-row">
					<h2 className="blog-section-title">Latest articles</h2>
					<div className="blog-header-line" aria-hidden="true" />
				</div>

				<div className="blog-grid">
					{posts.map((post, i) => (
						<div
							key={post.title}
							className={`sr-child sr-child--${Math.min(i + 1, 5)} ${i === 0 ? "blog-grid--featured-wrap" : ""}`}
						>
							<BlogCard post={post} index={i} />
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
