import { notFound } from "next/navigation";
import { marked } from "marked";
import { loadPosts } from "@/sections/Blogs/data/loadPosts";
import BlogPostPage from "@/sections/Blogs/components/BlogPostPage";

const posts = loadPosts();

export default async function BlogPostRoute({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;

	const post = posts.find((p) => p.slug === slug);
	if (!post || !post.content) {
		notFound();
	}

	const htmlContent = await marked.parse(post.content);

	return <BlogPostPage post={post} htmlContent={htmlContent} />;
}
