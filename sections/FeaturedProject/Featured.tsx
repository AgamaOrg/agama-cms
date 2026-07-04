"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Featured() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  const items = [
    { id: 1, title: "Project One", src: "/featured/verde.png", size: "large" },
    { id: 2, title: "Project Two", src: "/featured/verde.png", size: "small" },
    { id: 3, title: "Project Three", src: "/featured/verde.png", size: "medium" },
  ];

  return (
    <section
      ref={ref}
      className={`featured-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
      aria-labelledby="featured-title"
    >
      <div className="featured-inner">
        <p className="featured-eyebrow sr-child sr-child--1">FEATURED PROJECTS</p>

        <h2 id="featured-title" className="featured-title sr-child sr-child--2">
          Engineering products
          <br />
          that drive results.
        </h2>

        <div className="featured-grid sr-child sr-child--3" role="list">
          {items.map((it) => (
            <div
              className={`featured-item featured-item--${it.size}`}
              key={it.id}
              role="listitem"
            >
              <Image
                src={it.src}
                alt={it.title}
                width={1200}
                height={800}
                className="featured-image"
                priority={it.id === 1}
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          ))}
        </div>

        <div className="featured-cta sr-child sr-child--4">
          <Button href="#">Start a project</Button>
        </div>
      </div>
    </section>
  );
}
