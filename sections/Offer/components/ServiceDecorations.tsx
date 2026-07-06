export function LineArtLaptop() {
	return (
		<svg
			viewBox="0 0 700 420"
			className="h-auto w-full max-w-[24rem] text-zinc-300"
			fill="none"
			aria-hidden="true"
		>
			<path d="M130 128h392l-18 158H112l18-158Z" stroke="currentColor" strokeWidth="3.5" />
			<path d="M84 312h460l112 38H196L84 312Z" stroke="currentColor" strokeWidth="3.5" />
			<path d="M230 328h116l-22 28h-94l0-28Z" stroke="currentColor" strokeWidth="3.5" />
			<path d="M306 150h142l-4 110H288l18-110Z" stroke="currentColor" strokeWidth="3.5" />
			<circle cx="375" cy="137" r="5" fill="currentColor" />
			<path d="M166 286h145l-24 36H142l24-36Z" stroke="currentColor" strokeWidth="2.5" />
		</svg>
	);
}

export function Badge() {
	return (
		<div className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-[radial-gradient(circle_at_top_left,#9d7dff_0%,#6a39ff_52%,#2d0f7a_100%)] text-[0.7rem] font-semibold text-white shadow-[0_10px_30px_rgba(93,55,255,0.35)]">
			Z
		</div>
	);
}