export type FeaturedProjectItem = {
	id: number;
	title: string;
	src: string;
	size: "large" | "small" | "medium";
};

export const featuredItems: FeaturedProjectItem[] = [
	{ id: 1, title: "Project One", src: "/featured/verde.png", size: "large" },
	{ id: 2, title: "Project Two", src: "/featured/verde.png", size: "small" },
	{ id: 3, title: "Project Three", src: "/featured/verde.png", size: "medium" },
];

export const featuredEyebrow = "FEATURED PROJECTS";
export const featuredTitleLines = ["Engineering products", "that drive results."];