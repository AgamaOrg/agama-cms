"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const collectiveLabel = "The Collective";
const collectiveTitle = "Curated Minds.";
const collectiveDescription =
	"A small team of dedicated creators, strategists, and problem-solvers bringing every idea into confident focus.";

const teamMembers = [
	{
		name: "Marvin James Erosa",
		role: "Creative Director",
		image: "/meet-the-team/marvin.jpg",
		offsetClass: "lg:-mt-10",
	},
	{
		name: "Honeylet Igot",
		role: "Design Lead",
		image: "/meet-the-team/hani.jpg",
		offsetClass: "lg:mt-6",
	},
	{
		name: "Gladwin Ferdz Del Rosario",
		role: "Motion Designer",
		image: "/meet-the-team/gladwin.jpg",
		offsetClass: "lg:-mt-4",
	},
	{
		name: "Cathyren Sacatani",
		role: "Strategy Lead",
		image: "/meet-the-team/cathy.jpg",
		offsetClass: "lg:mt-10",
	},
	{
		name: "Nick Panizales",
		role: "Role Here",
		image: "/meet-the-team/nick.jpg",
		offsetClass: "lg:-mt-6",
	},
	{
		name: "Carl Blancaflor",
		role: "Role Here",
		image: "/meet-the-team/carlb.jpg",
		offsetClass: "lg:mt-2",
	},
	{
		name: "Carl Melvin Erosa",
		role: "Role Here",
		image: "/meet-the-team/carle.png",
		offsetClass: "lg:-mt-8",
	},
	{
		name: "Jhered Miguel Republica",
		role: "Role Here",
		image: "/meet-the-team/jhered.jpg",
		offsetClass: "lg:mt-4",
	},
	{
		name: "Mary Ruth Relator",
		role: "Role Here",
		image: "/placeholder-3.jpg",
		offsetClass: "lg:-mt-2",
	},
	{
		name: "Ezekiel Bustamante",
		role: "Role Here",
		image: "/placeholder-1.jpg",
		offsetClass: "lg:mt-8",
	},
];

export default function CuratedMinds() {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			aria-labelledby="curated-minds-title"
			className={`bg-[#111114] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-[30px] lg:py-28 scroll-reveal${isRevealed ? " revealed" : ""}`}
		>
			<div className="mx-auto max-w-[1180px]">
				<div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
					<div className="max-w-[28rem] sr-child sr-child--1">
						<p className="text-[0.7rem] font-semibold uppercase tracking-[0.38em] text-[#f5a341]">
							{collectiveLabel}
						</p>
						<h2
							id="curated-minds-title"
							className="mt-4 text-[clamp(2.8rem,5vw,4.8rem)] font-black leading-[0.92] tracking-[-0.07em] text-white"
						>
							{collectiveTitle}
						</h2>
					</div>

					<p className="max-w-[30rem] font-[family-name:var(--font-public-sans)] text-[16px] leading-7 text-white/72 md:pt-7 sr-child sr-child--2">
						{collectiveDescription}
					</p>
				</div>

				<div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:items-start lg:gap-5 sr-child sr-child--3">
					{teamMembers.map((member) => (
						<article key={member.name} className={`group ${member.offsetClass ?? ""}`}>
							<div className="overflow-hidden rounded-[28px] bg-white/6 shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
								<div className="relative aspect-[0.86] w-full">
									<Image
										src={member.image}
										alt={`${member.name}, ${member.role}`}
										fill
										sizes="(max-width: 1024px) 50vw, 280px"
										className="object-cover object-center grayscale transition duration-300 group-hover:grayscale-0"
									/>
								</div>
							</div>

							<div className="mt-4">
								<h3 className="text-[1.05rem] font-semibold tracking-[-0.03em] text-white">
									{member.name}
								</h3>
								<p className="mt-1 text-[0.78rem] uppercase tracking-[0.25em] text-white/56">
									{member.role}
								</p>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}