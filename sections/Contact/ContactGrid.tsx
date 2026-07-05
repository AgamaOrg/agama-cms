"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";

// ─── Animation helpers ────────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

// Continuous antigravity float for the solid offset shadows
function makeShadowFloat(delay: number): Variants {
  return {
    animate: {
      y: [0, -8, 0, 6, 0],
      x: [0, 3, 6, 2, 0],
      transition: {
        duration: 7 + delay * 0.8,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay,
      },
    },
  };
}

// ─── Project type options ─────────────────────────────────────────────────────

const projectTypes = [
  "Brand Identity",
  "Web Design",
  "Digital Product",
  "Motion & Animation",
  "Photography",
  "Consulting",
  "Other",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactGrid() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  }

  return (
    <section className="cgrid-shell">
      <motion.div
        className="cgrid-inner"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        {/* ── LEFT COLUMN: Form ── */}
        <motion.div className="cgrid-left" variants={fadeUp}>
          {/* Lime-green offset shadow — animated */}
          <motion.div
            className="cgrid-form-shadow"
            aria-hidden="true"
            variants={makeShadowFloat(0)}
            animate="animate"
          />

          {/* White form card */}
          <div className="cgrid-form-card">
            {submitted ? (
              <div className="cgrid-success">
                <span className="cgrid-success-icon">✓</span>
                <p className="cgrid-success-text">
                  Your inquiry has been sent! We&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Name */}
                <div className={`cgrid-field ${focusedField === "name" ? "is-focused" : ""}`}>
                  <label htmlFor="contact-name" className="cgrid-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    className="cgrid-input"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                {/* Email */}
                <div className={`cgrid-field ${focusedField === "email" ? "is-focused" : ""}`}>
                  <label htmlFor="contact-email" className="cgrid-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    className="cgrid-input"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                {/* Project Type */}
                <div
                  className={`cgrid-field cgrid-field--select ${
                    focusedField === "projectType" ? "is-focused" : ""
                  }`}
                >
                  <label htmlFor="contact-project-type" className="cgrid-label">
                    Project Type
                  </label>
                  <div className="cgrid-select-wrap">
                    <select
                      id="contact-project-type"
                      name="projectType"
                      className="cgrid-select"
                      value={formData.projectType}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("projectType")}
                      onBlur={() => setFocusedField(null)}
                    >
                      <option value="">Brand Identity</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {/* Custom chevron */}
                    <span className="cgrid-select-chevron" aria-hidden="true">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                        <path
                          d="M1 1l5 5 5-5"
                          stroke="#202124"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div className={`cgrid-field ${focusedField === "message" ? "is-focused" : ""}`}>
                  <label htmlFor="contact-message" className="cgrid-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about your bold idea..."
                    className="cgrid-textarea"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  className="cgrid-submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                >
                  Send Inquiry
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>

        {/* ── RIGHT COLUMN: Info + Image ── */}
        <motion.div className="cgrid-right" variants={fadeUp}>
          {/* Info blocks */}
          <div className="cgrid-info-blocks">
            {/* 01. Office */}
            <div className="cgrid-info-block">
              <span className="cgrid-info-num cgrid-info-num--orange">01.</span>
              <div className="cgrid-info-body">
                <p className="cgrid-info-heading">Office</p>
                <address className="cgrid-info-text">
                  Berlin, Mitte
                  <br />
                  Brunnenstraße 181
                  <br />
                  10119 Berlin, Germany
                </address>
              </div>
            </div>

            {/* 02. Direct */}
            <div className="cgrid-info-block">
              <span className="cgrid-info-num cgrid-info-num--blue">02.</span>
              <div className="cgrid-info-body">
                <p className="cgrid-info-heading">Direct</p>
                <p className="cgrid-info-text">
                  <a
                    href="mailto:hello@agama.studio"
                    className="cgrid-info-link"
                  >
                    hello@agama.studio
                  </a>
                  <br />
                  <a href="tel:+4930123456" className="cgrid-info-link">
                    +49 30 1234 567
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Follow Us */}
          <div className="cgrid-follow">
            <p className="cgrid-follow-label">Follow Us</p>
            <nav className="cgrid-follow-links" aria-label="Social media links">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="cgrid-follow-link"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="cgrid-follow-link"
              >
                LinkedIn
              </a>
              <a
                href="https://www.behance.net"
                target="_blank"
                rel="noopener noreferrer"
                className="cgrid-follow-link"
              >
                Behance
              </a>
            </nav>
          </div>

          {/* Grayscale office image with peach offset shadow */}
          <div className="cgrid-photo-wrap">
            {/* Peach solid shadow — animated */}
            <motion.div
              className="cgrid-photo-shadow"
              aria-hidden="true"
              variants={makeShadowFloat(1.4)}
              animate="animate"
            />
            <div className="cgrid-photo-frame">
              <Image
                src="/contact/office-interior.png"
                alt="AGAMA studio office interior — minimalist Berlin workspace"
                fill
                className="cgrid-photo-img"
                sizes="(max-width: 768px) 100vw, 45vw"
                priority={false}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
