import Button from "@/components/ui/Button";

const ctaTitle = "Let's collaborate";
const ctaDescription =
	"We’re always scouting new projects for brands, studios, and founders who want a calm, polished digital home.";
const ctaAction = "hello@agama.studio";

export default function AboutCta() {
	return (
		<section aria-labelledby="about-cta-title" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-[30px] lg:py-28">
			<div className="mx-auto max-w-[1180px]">
				<div className="mx-auto max-w-[860px] rounded-[32px] bg-[linear-gradient(180deg,#f6e7d2_0%,#f8efe4_100%)] px-6 py-14 text-center shadow-[0_20px_45px_rgba(32,33,36,0.08)] sm:px-10 sm:py-16 lg:px-16 lg:py-18">
					<h2
						id="about-cta-title"
						className="text-[clamp(2rem,3.8vw,3.4rem)] font-black tracking-[-0.06em] text-[color:var(--foreground)]"
					>
						{ctaTitle}
					</h2>

					<p className="mx-auto mt-4 max-w-[34rem] text-[0.98rem] leading-7 text-[#5f646b]">
						{ctaDescription}
					</p>

					<div className="mt-8 flex justify-center">
						<Button
							href={`mailto:${ctaAction}`}
							className="gap-2 bg-[#1c1c1e] px-6 py-3 text-[0.68rem] tracking-[0.3em] shadow-[0_18px_35px_rgba(28,28,30,0.22)] hover:bg-[#101012]"
						>
							<span>{ctaAction}</span>
							<span aria-hidden="true" className="text-[1rem] leading-none">
								→
							</span>
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}