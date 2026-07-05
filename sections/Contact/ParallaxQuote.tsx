"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ParallaxQuote() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax: background moves slower than scroll (creates depth)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="parallax-quote-shell" aria-label="Quote section">
      {/* Parallax background layer */}
      <motion.div
        className="parallax-quote-bg"
        style={{ y: bgY }}
        aria-hidden="true"
      />

      {/* Overlay for darkening */}
      <div className="parallax-quote-overlay" aria-hidden="true" />

      {/* Content */}
      <motion.div
        className="parallax-quote-content"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <blockquote className="parallax-quote-text">
          &ldquo;Simplicity is the ultimate sophistication.&rdquo;
        </blockquote>
        <cite className="parallax-quote-author">— Leonardo da Vinci</cite>
      </motion.div>
    </section>
  );
}
