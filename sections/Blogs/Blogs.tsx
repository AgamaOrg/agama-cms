"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import BlogHero from "./components/Hero";
import PostList from "./components/PostList";
import { posts } from "./components/postsData";

export default function Blogs() {
	const [activeCategory, setActiveCategory] = useState("All");

	const categories = useMemo(() => {
		const cats = new Set(posts.map((p) => p.category));
		return ["All", ...Array.from(cats)];
	}, []);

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
			<PostList activeCategory={activeCategory} />
			<Footer />
		</main>
	);
}
