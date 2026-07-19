"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const valuesTitle = "Our DNA";

const values = [
	{
		number: "01.",
		title: "Adaptability",
		description:
			"We move across software, hardware, and game systems without losing focus. No single tool defines us — the problem does.",
	},
	{
		number: "02.",
		title: "Precision",
		description:
			"Every system we ship is built with intent, from architecture down to the smallest interaction, because reliability isn't optional in the systems we build.",
	},
	{
		number: "03.",
		title: "Connection",
		description:
			"We build for real use — automation that saves hours, hardware that runs live events, systems that people actually depend on.",
	},
];

export default function AboutValues() {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			aria-labelledby="about-values-title"
			className={`px-4 py-24 sm:px-6 sm:py-28 lg:px-[30px] lg:py-36 scroll-reveal${isRevealed ? " revealed" : ""}`}
		>
			<div className="mx-auto max-w-[1180px]">
				<h2
					id="about-values-title"
					className="text-center text-[clamp(2.2rem,4vw,3.6rem)] font-black tracking-[-0.06em] text-[color:var(--foreground)] sr-child sr-child--1"
				>
					{valuesTitle}
				</h2>

				<div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-10">
					{values.map((value, i) => (
						<article
							key={value.number}
							className={`max-w-[24rem] sr-child sr-child--${i + 2}`}
						>
							<p className="text-[clamp(3rem,4.8vw,4.6rem)] leading-none font-black tracking-[-0.08em] text-black/10">
								{value.number}
							</p>
							<h3 className="mt-4 text-[clamp(1.6rem,2vw,2rem)] font-black tracking-[-0.05em] text-[color:var(--foreground)]">
								{value.title}
							</h3>
							<p className="mt-3 font-[family-name:var(--font-public-sans)] text-[16px] leading-7 text-[#555555]">
								{value.description}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}