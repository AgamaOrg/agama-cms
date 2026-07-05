const footerLinks = ["Instagram", "LinkedIn", "Pinterest", "Contact"];

export default function AboutFooter() {
	return (
		<footer className="border-t border-black/10 bg-white px-4 py-8 text-[#5f646b] sm:px-6 lg:px-[30px]">
			<div className="mx-auto flex max-w-[1180px] flex-col gap-4 md:flex-row md:items-end md:justify-between">
				<div>
					<p className="text-[1rem] font-semibold tracking-[-0.03em] text-[color:var(--foreground)]">Agama</p>
					<p className="mt-2 text-[0.8rem] leading-6">© 2026 Agama. All rights reserved.</p>
				</div>

				<nav aria-label="Footer social links">
					<ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] leading-6">
						{footerLinks.map((link) => (
							<li key={link}>
								<a className="transition-colors hover:text-[color:var(--foreground)]" href="#">
									{link}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</footer>
	);
}