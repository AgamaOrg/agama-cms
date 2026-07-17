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

export const eyebrow = "PROJECTS";
export const heading = "Systems we've built";

export const services: ServiceRow[] = [
	{
		number: "01.",
		title: "Automation Systems",
		description:
			"We build tools that remove repetitive work from real operations — from bulk mailing systems to auto-generated event certificates and DP blast generators. Built for speed, not spectacle.",
		media: {
			src: "/placeholder-1.jpg",
			alt: "Automation Systems placeholder",
		},
		imagePosition: "right",
	},
	{
		number: "02.",
		title: "Hardware & Event Systems",
		description:
			"From biometric hardware integration to full event infrastructure — we handled registration systems for Arduino Day PH 2026 (thousands of live registrants) and enterprise merch storefronts.",
		imagePosition: "left",
		media: {
			src: "/placeholder-2.jpg",
			alt: "Hardware & Event Systems placeholder",
		},
	},
	{
		number: "03.",
		title: "Sustainability Tech",
		description:
			"Verde is our answer to a real industry gap: automatic ESG tracking and reporting for the construction sector, born out of thesis research and built for real-world deployment.",
		media: {
			src: "/placeholder-3.jpg",
			alt: "Sustainability Tech placeholder",
		},
		imagePosition: "right",
	},
];