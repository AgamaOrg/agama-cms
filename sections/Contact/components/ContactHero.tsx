"use client";

import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

// Floating dot animation config — each dot gets slightly different params
const floatVariants = (delay: number, yRange: number, xRange: number): Variants => ({
  animate: {
    y: [0, -yRange, 0, yRange * 0.5, 0],
    x: [0, xRange * 0.4, xRange, xRange * 0.2, 0],
    transition: {
      duration: 6 + delay * 1.2,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay,
    },
  },
});

export default function ContactHero() {
  return (
    <section className="contact-hero-shell">
      <motion.span
        className="contact-dot contact-dot-lime"
        aria-hidden="true"
        variants={floatVariants(0, 14, 8)}
        animate="animate"
      />
      <motion.span
        className="contact-dot contact-dot-peach"
        aria-hidden="true"
        variants={floatVariants(1.2, 10, 12)}
        animate="animate"
      />
      <motion.span
        className="contact-dot contact-dot-dark"
        aria-hidden="true"
        variants={floatVariants(2.1, 18, 6)}
        animate="animate"
      />
      <motion.span
        className="contact-dot contact-dot-outline"
        aria-hidden="true"
        variants={floatVariants(0.7, 12, 9)}
        animate="animate"
      />

      <motion.div
        className="contact-hero-inner"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="contact-hero-eyebrow inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.38em] text-[#f5a341]"
          variants={fadeUp}
        >
          <span
            className="contact-hero-eyebrow-line inline-block h-px w-5 shrink-0 bg-[#f5a341] opacity-60"
            aria-hidden="true"
          />
          Get in touch
        </motion.p>
        <motion.h1 className="contact-hero-heading" variants={fadeUp}>
          Let&apos;s build something
          <br />
          bold together.
        </motion.h1>
        <motion.p className="contact-hero-sub font-[family-name:var(--font-public-sans)] text-[16px] leading-[1.6] text-[#555555]" variants={fadeUp}>
          We&apos;re a Berlin-based creative studio crafting brands,
          digital products, and experiences that leave a mark.
        </motion.p>
      </motion.div>
    </section>
  );
}
