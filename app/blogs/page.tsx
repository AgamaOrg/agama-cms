import { loadPosts } from "@/sections/Blogs/data/loadPosts";
import Blogs from "@/sections/Blogs/Blogs";

export default function BlogsPage() {
	const posts = loadPosts();

	return <Blogs posts={posts} />;
}
