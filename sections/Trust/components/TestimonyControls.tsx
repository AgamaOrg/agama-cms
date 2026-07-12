type TestimonyControlsProps = {
	onPrev: () => void;
	onNext: () => void;
};

export default function TestimonyControls({ onPrev, onNext }: TestimonyControlsProps) {
	return (
		<div className="testimony-controls sr-child sr-child--3" aria-label="Testimonial navigation">
			<button type="button" className="testimony-control" aria-label="Previous testimonial" onClick={onPrev}>
				←
			</button>
			<button type="button" className="testimony-control" aria-label="Next testimonial" onClick={onNext}>
				→
			</button>
		</div>
	);
}