import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import type { BlogPost } from "../data/types";

export default function BlogPostPage({
	post,
	htmlContent,
}: {
	post: BlogPost;
	htmlContent: string;
}) {
	return (
		<main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
			<div className="mx-auto max-w-[1180px] px-4 pb-4 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
				<Navbar />
			</div>

			<article className="max-w-[760px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
				<span
					className="inline-block px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-6"
					style={{ background: post.labelColor }}
				>
					{post.category}
				</span>

				<h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.9] mb-4 text-[#24262a]">
					{post.title}
				</h1>

				<div className="flex items-center gap-3 mb-10 text-sm text-[#666]">
					<div
						className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
						style={{ background: post.labelColor }}
					>
						{post.initials}
					</div>
					<span>
						{post.author} &middot; {post.date}
					</span>
				</div>

				{post.image && (
					<img
						src={post.image}
						alt={post.title}
						className="w-full rounded-2xl mb-10 max-h-[400px] object-cover"
					/>
				)}

				<hr className="border-t border-[rgba(0,0,0,0.06)] mb-10" />

				<div
					className="prose prose-lg max-w-none prose-headings:text-[#24262a] prose-headings:font-extrabold prose-headings:tracking-tight prose-p:text-[#555] prose-p:font-sans prose-a:text-[#f5a341] prose-strong:text-[#24262a] prose-code:text-[#7c3aed] prose-pre:bg-[#1e1e2e] prose-pre:rounded-2xl"
					dangerouslySetInnerHTML={{ __html: htmlContent }}
				/>
			</article>

			<Footer />
		</main>
	);
}
