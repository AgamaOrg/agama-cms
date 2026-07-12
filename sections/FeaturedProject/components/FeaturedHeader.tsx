type FeaturedHeaderProps = {
	eyebrow: string;
	titleLines: string[];
	sectionTitleId: string;
};

export default function FeaturedHeader({ eyebrow, titleLines, sectionTitleId }: FeaturedHeaderProps) {
	return (
		<>
			<p className="featured-eyebrow sr-child sr-child--1">{eyebrow}</p>

			<h2 id={sectionTitleId} className="featured-title sr-child sr-child--2">
				{titleLines.map((line, index) => (
					<span key={line}>
						{line}
						{index < titleLines.length - 1 ? <br /> : null}
					</span>
				))}
			</h2>
		</>
	);
}