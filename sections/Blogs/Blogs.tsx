import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import BlogHero from "./components/Hero";
import PostList from "./components/PostList";

export default function Blogs() {
	return (
		<main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
			<div className="mx-auto max-w-[1180px] px-4 pb-4 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
				<Navbar />
			</div>
			<BlogHero />
			<PostList />
			<Footer />
		</main>
	);
}
