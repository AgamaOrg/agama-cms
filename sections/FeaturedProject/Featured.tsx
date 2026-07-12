"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { FeaturedCTA, FeaturedGrid, FeaturedHeader, featuredEyebrow, featuredItems, featuredTitleLines } from "@/sections/FeaturedProject/components";

export default function Featured() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`featured-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
      aria-labelledby="featured-title"
    >
      <div className="featured-inner">
        <FeaturedHeader eyebrow={featuredEyebrow} titleLines={featuredTitleLines} sectionTitleId="featured-title" />

        <FeaturedGrid items={featuredItems} />

        <FeaturedCTA />
      </div>
    </section>
  );
}
