"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import ShinyText from "@/components/ui/ShinyText";

export default function ContactGreet() {
	const [ref, isRevealed] = useScrollReveal<HTMLElement>();

	return (
		<section
			ref={ref}
			className={`contact-greet-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
			aria-labelledby="contact-greet-title"
		>
			<div className="contact-greet-inner">
				<h2 id="contact-greet-title" className="contact-greet-title">
					<span className="contact-greet-line contact-greet-line-one sr-child sr-child--1">
						Let&apos;s create something
					</span>
					<span className="contact-greet-line contact-greet-line-two sr-child sr-child--2">
						<ShinyText
							text="unforgettable"
							color="#ffad49"
							shineColor="#fff8e7"
							speed={3}
							className="contact-greet-highlight"
						/>{" "}
						<span>together.</span>
					</span>
				</h2>

				<p className="contact-greet-email sr-child sr-child--3">
					say hello at <a href="mailto:anongemail@gmail.com">anongemail@gmail.com</a>
				</p>
			</div>
		</section>
	);
}
