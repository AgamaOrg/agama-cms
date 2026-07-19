"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import BlogHero from "./components/Hero";
import PostList from "./components/PostList";
import type { BlogPost } from "./data/types";

export default function Blogs({ posts }: { posts: BlogPost[] }) {
	const [activeCategory, setActiveCategory] = useState("All");

	const categories = useMemo(() => {
		const cats = new Set(posts.map((p) => p.category));
		return ["All", ...Array.from(cats)];
	}, [posts]);

	return (
		<main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
			<div className="mx-auto max-w-[1180px] px-4 pb-4 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
				<Navbar />
			</div>
			<BlogHero
				activeCategory={activeCategory}
				onCategoryChange={setActiveCategory}
				categories={categories}
			/>
			<PostList posts={posts} activeCategory={activeCategory} />
			<Footer />
		</main>
	);
}
