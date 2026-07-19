"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { TestimonyCard, TestimonyControls, TestimonyHeader, testimonyEyebrow, testimonyTitleLines } from "./components";
import { useTestimonyCarousel } from "./hooks";

export default function Testimony() {
  const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>();
  const { testimonial, direction, index, handlePrev, handleNext } = useTestimonyCarousel();

  return (
    <section ref={sectionRef} className={`testimony-shell scroll-reveal${isRevealed ? " revealed" : ""}`} aria-labelledby="testimony-title">
      <div className="testimony-inner">
        <div className="testimony-copy">
          <TestimonyHeader eyebrow={testimonyEyebrow} titleLines={testimonyTitleLines} />

          <TestimonyControls onPrev={handlePrev} onNext={handleNext} />
        </div>

        <div className="testimony-card-wrap">
          <TestimonyCard testimonial={testimonial} index={index} direction={direction} />
        </div>
      </div>
    </section>
  );
}
