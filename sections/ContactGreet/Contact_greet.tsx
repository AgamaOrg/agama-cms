export default function ContactGreet() {
	return (
		<section className="contact-greet-shell" aria-labelledby="contact-greet-title">
			<div className="contact-greet-inner">
				<h2 id="contact-greet-title" className="contact-greet-title">
					<span className="contact-greet-line contact-greet-line-one">
						Let&apos;s create something
					</span>
					<span className="contact-greet-line contact-greet-line-two">
						<span className="contact-greet-highlight">unforgettable</span>{" "}
						<span>together.</span>
					</span>
				</h2>

				<p className="contact-greet-email">
					say hello at <a href="mailto:anongemail@gmail.com">anongemail@gmail.com</a>
				</p>
			</div>
		</section>
	);
}
