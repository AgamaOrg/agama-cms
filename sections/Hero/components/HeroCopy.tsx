import Image from "next/image";

export default function HeroCopy() {
	return (
		<div className="hero-copy">
			<h1 className="hero-anim hero-anim--h1">
				Blends Into Any Stack.
				<br />
				Builds What Matters.
			</h1>

			<p className="hero-anim hero-anim--p font-[family-name:var(--font-public-sans)] text-[16px] leading-[1.6] text-[#555555]">
				Hardware, software, and systems engineering — from prototype to production.
			</p>

			<a className="hero-start-button hero-anim hero-anim--btn" href="/contact">
				<Image
					src="/icons/megaphone_icon.png"
					alt="Megaphone"
					width={16}
					height={16}
					color="#202124"	
				/>
				Start a project
			</a>
		</div>
	);
}