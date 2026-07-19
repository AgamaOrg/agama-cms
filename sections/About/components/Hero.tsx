"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const heroTitle1 = "We are";
const heroTitle2 = "Agama.";
const heroDescription = "Building systems that adapt — across software, hardware, and every layer in between.";

export default function AboutHero() {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			aria-labelledby="about-hero-title"
			className={`relative px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-[30px] lg:pb-28 lg:pt-14 scroll-reveal${isRevealed ? " revealed" : ""}`}
		>
			<div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.82fr)] lg:gap-12">
				<div className="max-w-2xl sr-child sr-child--1">
					<div className="mb-4 flex items-center gap-3">
						<span className="inline-block h-px w-6 bg-[color:var(--accent-orange)]" />
						<span className="text-[11px] font-bold tracking-[0.38em] text-[color:var(--accent-orange)]">
							ABOUT
						</span>
					</div>

					<h1
						id="about-hero-title"
						className="max-w-[6ch] text-[clamp(3.5rem,8vw,6.3rem)] font-black leading-[0.9] tracking-[-0.07em] text-[color:var(--foreground)]"
					>
						{heroTitle1}
						<br />
						{heroTitle2}
					</h1>

					<p className="mt-6 max-w-[38ch] font-[family-name:var(--font-public-sans)] text-[16px] leading-[1.6] text-[#555555] sm:mt-7">
						{heroDescription}
					</p>

					<div className="mt-8 flex flex-wrap gap-3">
						<a
							href="/contact"
							className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-[0.625rem] font-semibold uppercase tracking-[0.38em] text-white shadow-[0_18px_35px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-zinc-800 hover:shadow-[0_24px_48px_rgba(0,0,0,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
						>
							Start a project
						</a>
						<a
							href="/projects"
							className="inline-flex items-center gap-2 rounded-full border-2 border-neutral-400 bg-transparent px-6 py-3 text-[0.625rem] font-semibold uppercase tracking-[0.38em] text-black transition-all duration-300 hover:border-black hover:bg-black/5 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
						>
							Our Projects
						</a>
					</div>
				</div>

				<div className="relative aspect-[0.88] w-full max-w-[560px] justify-self-start sm:aspect-[0.86] lg:max-w-[580px] lg:justify-self-end sr-child sr-child--2">
					<div className="absolute -right-10 top-4 -z-10 h-[350px] w-[350px] rounded-full bg-[radial-gradient(ellipse_at_40%_40%,var(--accent-orange)_0%,#1a3a52_50%,transparent_70%)] opacity-20 blur-[90px] sm:h-[450px] sm:w-[450px]" />
					<Image
						src="/meet-the-team/logo.png"
						alt="Placeholder image for the Agama hero section"
						fill
						priority
						sizes="(max-width: 1024px) 100vw, 560px"
						className="object-cover object-center"
					/>
				</div>
			</div>

			<div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
				<span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-black/30">
					Scroll
				</span>
				<div className="h-8 w-px bg-black/20" />
			</div>
		</section>
	);
}