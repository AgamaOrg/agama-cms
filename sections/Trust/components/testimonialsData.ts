export interface Testimonial {
	quote: string;
	author: string;
	role: string;
	initials: string;
	avatarColor: string;
}

export const testimonials: Testimonial[] = [
	{
		quote: "LopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopit LopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopitLopit",
		author: "Maria Santos",
		role: "Bride",
		initials: "MS",
		avatarColor: "#f5a341",
	},
	{
		quote: "LGTM",
		author: "James Reyes",
		role: "E-commerce Director",
		initials: "JR",
		avatarColor: "#39a6f7",
	},
	{
		quote: "SHEESHHH",
		author: "Dr. Keiko Tanaka",
		role: "Art Curator",
		initials: "KT",
		avatarColor: "#3bc72a",
	},
];

export const testimonyEyebrow = "WORDS FROM CLIENTS";
export const testimonyTitleLines = ["Trust is the foundation", "of every masterpiece."];