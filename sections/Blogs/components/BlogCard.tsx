import Link from "next/link";
import type { BlogPost } from "./postsData";

function CardDots({ color }: { color: string }) {
	return (
		<>
			<span
				className="blog-card-dot"
				style={{ top: "18%", right: "22%", width: 14, height: 14, background: color, opacity: 0.4 }}
			/>
			<span
				className="blog-card-dot"
				style={{ bottom: "22%", left: "16%", width: 22, height: 22, background: color, opacity: 0.25 }}
			/>
			<span
				className="blog-card-dot"
				style={{ top: "40%", right: "36%", width: 8, height: 8, background: color, opacity: 0.5 }}
			/>
		</>
	);
}

function FeaturedDots({ color }: { color: string }) {
	return (
		<>
			<span
				className="blog-card-dot"
				style={{ top: "15%", right: "28%", width: 24, height: 24, background: color, opacity: 0.3 }}
			/>
			<span
				className="blog-card-dot"
				style={{ bottom: "30%", left: "20%", width: 36, height: 36, background: color, opacity: 0.2 }}
			/>
			<span
				className="blog-card-dot"
				style={{ top: "50%", left: "50%", width: 12, height: 12, background: color, opacity: 0.35 }}
			/>
			<span
				className="blog-card-dot"
				style={{ bottom: "18%", right: "18%", width: 16, height: 16, background: "rgba(255,255,255,0.15)" }}
			/>
		</>
	);
}

export default function BlogCard({ post, index }: { post: BlogPost; index: number }) {
	const isFeatured = index === 0;

	if (isFeatured) {
		return (
			<article className="blog-card blog-card--featured">
				<div className="blog-card-visual" style={{ background: post.gradient }}>
					<FeaturedDots color={post.dotColor} />
				</div>
				<div className="blog-card-body">
					<span className="blog-card-label" style={{ background: post.labelColor }}>
						{post.category}
					</span>
					<h3 className="blog-card-title blog-card-title--lg">{post.title}</h3>
					<p className="blog-card-excerpt">{post.excerpt}</p>
					<div className="blog-card-meta">
						<div className="blog-card-avatar" style={{ background: post.labelColor }}>
							{post.initials}
						</div>
						<div className="blog-card-author-date">
							<span className="blog-card-author">{post.author}</span>
							<span className="blog-card-date">{post.date}</span>
						</div>
					</div>
					{post.slug ? (
						<Link href={`/blogs/${post.slug}`} className="blog-card-read">
							Read article
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</Link>
					) : (
						<span className="blog-card-read blog-card-read--disabled" style={{ opacity: 0.4, cursor: "default" }}>
							Read article
							<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</span>
					)}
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
				<span className="blog-card-label" style={{ background: post.labelColor }}>
					{post.category}
				</span>
				<h3 className="blog-card-title">{post.title}</h3>
				<p className="blog-card-excerpt">{post.excerpt}</p>
				<div className="blog-card-meta">
					<div className="blog-card-avatar" style={{ background: post.labelColor }}>
						{post.initials}
					</div>
					<div className="blog-card-author-date">
						<span className="blog-card-author">{post.author}</span>
						<span className="blog-card-date">{post.date}</span>
					</div>
				</div>
				{post.slug ? (
						<Link href={`/blogs/${post.slug}`} className="blog-card-read">
							Read article
							<svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</Link>
					) : (
						<span className="blog-card-read blog-card-read--disabled" style={{ opacity: 0.4, cursor: "default" }}>
							Read article
							<svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</span>
					)}
			</div>
		</article>
	);
}
