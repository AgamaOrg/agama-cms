export type FeaturedProjectItem = {
	id: number;
	title: string;
	src: string;
	size: "large" | "small" | "medium";
};

export const featuredItems: FeaturedProjectItem[] = [
	{ id: 1, title: "Arduino Day PH Website", src: "/featured/ADPHWebsite.png", size: "large" },
	{ id: 2, title: "Verde", src: "/featured/verde.png", size: "small" },
	{ id: 3, title: "FrameIt", src: "/featured/frameit.png", size: "medium" },
];

export const featuredEyebrow = "FEATURED PROJECTS";
export const featuredTitleLines = ["Engineering products", "that drive results."];