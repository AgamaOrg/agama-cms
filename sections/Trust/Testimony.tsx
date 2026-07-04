"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useScrollReveal } from "@/hooks/useScrollReveal"

interface Testimonial {
  quote: string
  author: string
  role: string
  initials: string
  avatarColor: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Lopit",
    author: "Maria Santos",
    role: "Bride",
    initials: "MS",
    avatarColor: "#f5a341",
  },
  {
    quote:
      "LGTM",
    author: "James Reyes",
    role: "E-commerce Director",
    initials: "JR",
    avatarColor: "#39a6f7",
  },
  {
    quote:
      "SHEESHHH",
    author: "Dr. Keiko Tanaka",
    role: "Art Curator",
    initials: "KT",
    avatarColor: "#3bc72a",
  }
]

export default function Testimony() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const t = testimonials[index]

  function startAutoRotate() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setDirection(1)
      setIndex(i => (i + 1) % testimonials.length)
    }, 5000)
  }

  useEffect(() => {
    startAutoRotate()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  function handlePrev() {
    setDirection(-1)
    setIndex(i => (i - 1 + testimonials.length) % testimonials.length)
    startAutoRotate()
  }

  function handleNext() {
    setDirection(1)
    setIndex(i => (i + 1) % testimonials.length)
    startAutoRotate()
  }

  const variants = {
    enter: (dir: number) => ({ x: dir * 100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -100, opacity: 0 }),
  }

  return (
    <section ref={sectionRef} className={`testimony-shell scroll-reveal${isRevealed ? " revealed" : ""}`} aria-labelledby="testimony-title">
      <div className="testimony-inner">
        <div className="testimony-copy">
          <p className="testimony-eyebrow sr-child sr-child--1">WORDS FROM CLIENTS</p>
          <h2 id="testimony-title" className="testimony-title sr-child sr-child--2">
            Trust is the foundation
            <br />
            of every masterpiece.
          </h2>

          <div className="testimony-controls sr-child sr-child--3" aria-label="Testimonial navigation">
            <button
              type="button"
              className="testimony-control"
              aria-label="Previous testimonial"
              onClick={handlePrev}
            >
              ←
            </button>
            <button
              type="button"
              className="testimony-control"
              aria-label="Next testimonial"
              onClick={handleNext}
            >
              →
            </button>
          </div>
        </div>

        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            className="testimony-card"
            key={index}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            custom={direction}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="testimony-quote-mark" aria-hidden="true">
              &ldquo;&rdquo;
            </div>

            <div className="testimony-card-accent" aria-hidden="true" />

            <p className="testimony-quote">&ldquo;{t.quote}&rdquo;</p>

            <div className="testimony-author">
              <div
                className="testimony-avatar"
                aria-hidden="true"
                style={{ background: t.avatarColor }}
              >
                {t.initials}
              </div>

              <div className="testimony-author-copy">
                <p className="testimony-author-name">{t.author}</p>
                <p className="testimony-author-role">{t.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
