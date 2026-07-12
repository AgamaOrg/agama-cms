"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const heroTitle = "We are Agama.";
const heroDescription = "Crafting digital rhythms and minimalist aesthetics through the lens of clarity and purpose.";

export default function AboutHero() {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			aria-labelledby="about-hero-title"
			className={`px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-[30px] lg:pb-28 lg:pt-14 scroll-reveal${isRevealed ? " revealed" : ""}`}
		>
			<div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.82fr)] lg:gap-12">
				<div className="max-w-2xl sr-child sr-child--1">
					<h1
						id="about-hero-title"
						className="max-w-[8ch] text-[clamp(3.5rem,8vw,6.3rem)] font-black leading-[0.9] tracking-[-0.07em] text-[color:var(--foreground)]"
					>
						{heroTitle}
					</h1>

					<p className="mt-6 max-w-[38ch] font-[family-name:var(--font-public-sans)] text-[16px] leading-[1.6] text-[#555555] sm:mt-7">
						{heroDescription}
					</p>
				</div>

				<div className="relative w-full max-w-[420px] justify-self-start lg:max-w-[440px] lg:justify-self-end sr-child sr-child--2">
					<div className="absolute -right-6 top-10 -z-10 h-36 w-36 rounded-full bg-[color:var(--accent-orange)]/10 blur-3xl sm:h-44 sm:w-44" />
					<div className="relative aspect-[0.88] w-[min(100%,420px)] overflow-hidden rounded-[30px] bg-[#e8e4dd] shadow-[0_20px_45px_rgba(32,33,36,0.12)] sm:aspect-[0.86] lg:w-[min(100%,440px)]">
						<Image
							src="/meet-the-team/marvin.jpg"
							alt="Placeholder image for the Agama hero section"
							fill
							priority
							sizes="(max-width: 1024px) 100vw, 420px"
							className="object-cover object-center"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}