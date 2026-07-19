import Link from "next/link";
import type { BlogPost } from "../data/types";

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

function CardContent({ post, isFeatured }: { post: BlogPost; isFeatured: boolean }) {
	return (
		<article className={`blog-card${isFeatured ? " blog-card--featured" : ""}`}>
			<div
				className="blog-card-visual"
				style={post.image ? undefined : { background: post.gradient }}
			>
				{post.image ? (
					<img
						src={post.image}
						alt={post.title}
						className="blog-card-img"
					/>
				) : isFeatured ? (
					<FeaturedDots color={post.dotColor} />
				) : (
					<CardDots color={post.dotColor} />
				)}
			</div>
			<div className="blog-card-body">
				<span className="blog-card-label" style={{ background: post.labelColor }}>
					{post.category}
				</span>
				<h3 className={`blog-card-title${isFeatured ? " blog-card-title--lg" : ""}`}>{post.title}</h3>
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
				{post.slug && (
					<span className="blog-card-read">
						Read article
						<svg width={isFeatured ? 14 : 12} height={isFeatured ? 14 : 12} viewBox="0 0 14 14" fill="none" aria-hidden="true">
							<path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</span>
				)}
			</div>
		</article>
	);
}

export default function BlogCard({ post, index }: { post: BlogPost; index: number }) {
	const isFeatured = index === 0;

	if (!post.slug) {
		return <CardContent post={post} isFeatured={isFeatured} />;
	}

	return (
		<Link href={`/blogs/${post.slug}`} className="block no-underline text-inherit">
			<CardContent post={post} isFeatured={isFeatured} />
		</Link>
	);
}
