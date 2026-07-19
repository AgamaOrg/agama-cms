import { AnimatePresence, motion } from "framer-motion";
import type { Testimonial } from "./testimonialsData";

type TestimonyCardProps = {
	testimonial: Testimonial;
	index: number;
	direction: number;
};

export default function TestimonyCard({ testimonial, index, direction }: TestimonyCardProps) {
	const variants = {
		enter: (dir: number) => ({ x: dir * 100, opacity: 0 }),
		center: { x: 0, opacity: 1 },
		exit: (dir: number) => ({ x: dir * -100, opacity: 0 }),
	};

	const textLength = testimonial.quote.length;
	let dynamicFontSize = "clamp(28px, 3.5vw, 56px)";
	if (textLength > 200) dynamicFontSize = "clamp(14px, 1.5vw, 20px)";
	else if (textLength > 120) dynamicFontSize = "clamp(18px, 2vw, 28px)";
	else if (textLength > 60) dynamicFontSize = "clamp(22px, 2.5vw, 36px)";

	return (
		<AnimatePresence mode="popLayout" custom={direction}>
			<motion.div
				className="testimony-card"
				key={index}
				variants={variants}
				initial="enter"
				animate="center"
				exit="exit"
				custom={direction}
				transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
			>
				<div className="testimony-quote-mark" aria-hidden="true">
					&ldquo;&rdquo;
				</div>

				<div className="testimony-card-accent" aria-hidden="true" />

				<p className="testimony-quote" style={{ fontSize: dynamicFontSize }}>
					&ldquo;{testimonial.quote}&rdquo;
				</p>

				<div className="testimony-author">
					<div
						className="testimony-avatar"
						aria-hidden="true"
						style={{ background: testimonial.avatarColor }}
					>
						{testimonial.initials}
					</div>

					<div className="testimony-author-copy">
						<p className="testimony-author-name">{testimonial.author}</p>
						<p className="testimony-author-role">{testimonial.role}</p>
					</div>
				</div>
			</motion.div>
		</AnimatePresence>
	);
}