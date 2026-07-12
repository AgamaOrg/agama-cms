"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const originLabel = "Origin story";
const originTitle = "Where rhythm meets geometry.";
const originParagraphs = [
	"Founded as a small collective of visual storytellers and digital builders, Agama grows from a belief that strong brands feel intentional before they feel loud.",
	"Each layout is shaped with restraint, measured contrast, and a pace that lets ideas breathe long enough to be remembered.",
];

export default function OriginStory() {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			aria-labelledby="origin-story-title"
			className={`px-4 pb-20 pt-14 sm:px-6 sm:pb-24 lg:px-[30px] lg:pb-32 lg:pt-20 scroll-reveal${isRevealed ? " revealed" : ""}`}
		>
			<div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[minmax(320px,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
				<div className="relative isolate order-1 w-full max-w-[420px] lg:max-w-[470px] lg:order-none lg:justify-self-start sr-child sr-child--1">
					<div className="absolute -left-8 bottom-4 -z-10 h-40 w-40 rounded-full bg-[color:var(--accent-green)]/20 blur-3xl sm:h-48 sm:w-48" />
					<div className="relative aspect-[1.15] w-[min(100%,420px)] overflow-hidden rounded-[28px] bg-[#ebe7df] shadow-[0_18px_40px_rgba(32,33,36,0.1)] lg:w-[min(100%,470px)]">
						<Image
							src="/placeholder-2.jpg"
							alt="Placeholder image for the Agama origin story section"
							fill
							sizes="(max-width: 1024px) 100vw, 470px"
							className="object-cover object-center"
						/>
					</div>
				</div>

				<div className="max-w-[36rem] lg:justify-self-end sr-child sr-child--2">
					<p className="text-[0.7rem] font-semibold uppercase tracking-[0.38em] text-[color:var(--accent-orange)]">
						{originLabel}
					</p>
					<h2
						id="origin-story-title"
						className="mt-4 max-w-[10ch] text-[clamp(2.4rem,5.2vw,4.7rem)] font-black leading-[0.92] tracking-[-0.07em] text-[color:var(--foreground)]"
					>
						{originTitle}
					</h2>

					<div className="mt-6 space-y-5 font-[family-name:var(--font-public-sans)] text-[16px] leading-7 text-[#555555]">
						{originParagraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}