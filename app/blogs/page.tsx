import Navbar from "@/components/common/Navbar";
import BlogHero from "@/sections/Blogs/Hero";
import PostList from "@/sections/Blogs/PostList";
import Footer from "@/components/common/Footer";

export default function BlogsPage() {
	return (
		<main className="bg-[color:var(--background)] text-[color:var(--foreground)]">
			<div className="mx-auto max-w-[1180px] px-4 pb-20 pt-4 sm:px-6 lg:px-[30px] lg:pt-6 bg-[#fcf9f8]">
				<Navbar />
			</div>
			<BlogHero />
			<PostList />
			<Footer />
		</main>
	);
}
