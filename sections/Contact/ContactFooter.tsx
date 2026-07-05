"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Behance", href: "https://www.behance.net" },
  { label: "Twitter", href: "https://twitter.com" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ContactFooter() {
  return (
    <footer className="contact-footer-shell">
      <div className="contact-footer-inner">
        {/* Top row */}
        <motion.div
          className="contact-footer-top"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="contact-footer-brand-block">
            <p className="contact-footer-brand">AGAMA</p>
            <p className="contact-footer-tagline">
              We craft digital experiences that leave a lasting
              <br />
              impression on the global creative landscape.
            </p>
          </div>

          <nav className="contact-footer-socials" aria-label="Social links">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-footer-social-link"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </motion.div>

        {/* Divider */}
        <div className="contact-footer-divider" aria-hidden="true" />

        {/* Bottom row */}
        <motion.div
          className="contact-footer-bottom"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="contact-footer-copy">
            &copy; 2024 AGAMA Studio. All rights reserved.
          </p>
          <nav className="contact-footer-legal" aria-label="Legal links">
            <Link href="/privacy-policy" className="contact-footer-legal-link">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="contact-footer-legal-link">
              Terms of Service
            </Link>
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}
