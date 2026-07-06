export type ServiceRow = {
	number: string;
	title: string;
	description: string;
	imagePosition: "left" | "right";
	hasSupplementalIllustration?: boolean;
	media: {
		src: string;
		alt: string;
		kind: "photo" | "illustration";
		frameColor?: string;
		rotationClass?: string;
		innerRotationClass?: string;
	};
	copyOffsetClassName?: string;
	mediaOffsetClassName?: string;
};

export const eyebrow = "CAPABILITIES";
export const heading = "Services we provide";

export const services: ServiceRow[] = [
	{
		number: "01.",
		title: "service 1 here",
		description:
			"service desc here blablablablablablablablablablabla blablabla blablablablabla",
		media: {
			src: "/placeholder-1.jpg",
			alt: "Service 1 preview placeholder",
			kind: "photo",
			frameColor: "#ffad4d",
			rotationClass: "rotate-[4deg]",
			innerRotationClass: "-rotate-[2deg]",
		},
		imagePosition: "right",
		copyOffsetClassName: "lg:pt-2",
		mediaOffsetClassName: "lg:pt-0",
	},
	{
		number: "02.",
		title: "service 2 here",
		description:
			"service desc here blablablablablablablablablablabla blablabla blablablablabla",
		imagePosition: "left",
		hasSupplementalIllustration: true,
		media: {
			src: "/placeholder-2.jpg",
			alt: "Service 2 preview placeholder",
			kind: "photo",
			frameColor: "#7ea7ff",
			rotationClass: "-rotate-[3deg]",
			innerRotationClass: "rotate-[1deg]",
		},
		copyOffsetClassName: "lg:pt-14 lg:justify-self-end",
	},
	{
		number: "03.",
		title: "service 3 here",
		description:
			"service desc here blablablablablablablablablablabla blablabla blablablablabla",
		media: {
			src: "/placeholder-3.jpg",
			alt: "Service 3 preview placeholder",
			kind: "photo",
			frameColor: "#3de318",
			rotationClass: "-rotate-[4deg]",
			innerRotationClass: "rotate-[2deg]",
		},
		imagePosition: "right",
		copyOffsetClassName: "lg:pt-16",
		mediaOffsetClassName: "lg:pt-8",
	},
];