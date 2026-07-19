"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import BlogCard from "./BlogCard";
import type { BlogPost } from "../data/types";

export default function PostList({ posts, activeCategory }: { posts: BlogPost[]; activeCategory?: string }) {
	const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>();

	const filteredPosts =
		activeCategory && activeCategory !== "All"
			? posts.filter((p) => p.category === activeCategory)
			: posts;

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
					{filteredPosts.map((post, i) => (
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
