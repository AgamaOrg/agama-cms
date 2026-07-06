export type ServiceRow = {
	number: string;
	title: string;
	description: string;
	imagePosition: "left" | "right";
	hasSupplementalIllustration?: boolean;
	media: {
		src: string;
		alt: string;
	};
};

export const eyebrow = "CAPABILITIES";
export const heading = "Services we provide";

export const services: ServiceRow[] = [
	{
		number: "01.",
		title: "Experience Design",
		description:
			"We offer unique perspectives and creative solutions for modern digital problems. Our approach is grounded in simplicity and intent.",
		media: {
			src: "/placeholder-1.jpg",
			alt: "Experience Design placeholder",
		},
		imagePosition: "right",
	},
	{
		number: "02.",
		title: "Systems Thinking",
		description:
			"Designing for the future requires understanding the present. We bridge the gap with sophisticated UI/UX systems that scale.",
		imagePosition: "left",
		media: {
			src: "/placeholder-2.jpg",
			alt: "Systems Thinking placeholder",
		},
	},
	{
		number: "03.",
		title: "Visual Identity",
		description:
			"Brand identity is more than just a logo. It’s a feeling, a rhythm, and a story told through every purposeful pixel.",
		media: {
			src: "/placeholder-3.jpg",
			alt: "Visual Identity placeholder",
		},
		imagePosition: "right",
	},
];