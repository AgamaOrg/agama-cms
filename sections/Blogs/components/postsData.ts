export interface BlogPost {
	title: string;
	excerpt: string;
	category: string;
	author: string;
	date: string;
	gradient: string;
	dotColor: string;
	labelColor: string;
	initials: string;
}

export const posts: BlogPost[] = [
	{
		title: "The Art of Visual Storytelling Through a Lens",
		excerpt:
			"Exploring how composition, light, and emotion come together to create narratives that linger long after the shutter clicks.",
		category: "Photography",
		author: "Maria Santos",
		date: "Jun 12, 2026",
		gradient: "linear-gradient(135deg, #f5a341 0%, #f7c948 50%, #ffd966 100%)",
		dotColor: "#ffd966",
		labelColor: "#f5a341",
		initials: "MS",
	},
	{
		title: "Designing With Intent: Why Every Pixel Matters",
		excerpt:
			"A deep dive into our design philosophy — where minimalism meets meaning in every project we craft.",
		category: "Design",
		author: "James Reyes",
		date: "May 28, 2026",
		gradient: "linear-gradient(135deg, #39a6f7 0%, #5bc0ff 50%, #8ad4ff 100%)",
		dotColor: "#8ad4ff",
		labelColor: "#39a6f7",
		initials: "JR",
	},
	{
		title: "Behind the Scenes of a Brand Launch Campaign",
		excerpt:
			"From mood boards to final deliverables — an inside look at how we brought a brand identity to life.",
		category: "Branding",
		author: "Cathy Lim",
		date: "May 10, 2026",
		gradient: "linear-gradient(135deg, #3bc72a 0%, #6ee85e 50%, #9cf58e 100%)",
		dotColor: "#9cf58e",
		labelColor: "#3bc72a",
		initials: "CL",
	},
	{
		title: "Finding Light in Unexpected Places",
		excerpt:
			"Sometimes the best shots come from the most ordinary moments. Here is how we stay inspired every day.",
		category: "Photography",
		author: "Nick Cruz",
		date: "Apr 22, 2026",
		gradient: "linear-gradient(135deg, #f5a341 0%, #e07a5f 50%, #c06c84 100%)",
		dotColor: "#c06c84",
		labelColor: "#f5a341",
		initials: "NC",
	},
	{
		title: "The Tools That Power Our Creative Workflow",
		excerpt:
			"A candid roundup of the cameras, software, and gear we rely on to deliver consistent quality.",
		category: "Process",
		author: "Gladwin Tan",
		date: "Apr 5, 2026",
		gradient: "linear-gradient(135deg, #7c5cbf 0%, #a78bfa 50%, #c4b5fd 100%)",
		dotColor: "#c4b5fd",
		labelColor: "#7c5cbf",
		initials: "GT",
	},
	{
		title: "Why Authenticity Always Wins in Visual Content",
		excerpt:
			"In a world of filters and polish, raw honesty cuts through the noise. Here is why we lean into the real.",
		category: "Insights",
		author: "Hani Reyes",
		date: "Mar 18, 2026",
		gradient: "linear-gradient(135deg, #e05a7a 0%, #f472b6 50%, #f9a8d4 100%)",
		dotColor: "#f9a8d4",
		labelColor: "#e05a7a",
		initials: "HR",
	},
];
