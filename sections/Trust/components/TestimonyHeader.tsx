type TestimonyHeaderProps = {
	eyebrow: string;
	titleLines: string[];
};

export default function TestimonyHeader({ eyebrow, titleLines }: TestimonyHeaderProps) {
	return (
		<>
			<p className="testimony-eyebrow sr-child sr-child--1">{eyebrow}</p>
			<h2 id="testimony-title" className="testimony-title sr-child sr-child--2">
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