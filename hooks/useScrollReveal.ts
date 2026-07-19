"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: IntersectionObserverInit = {}
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If already visible (e.g. above fold), reveal immediately
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
          // Dispatch window resize events so Lenis / scroll containers recalculate layout height as children reveal
          setTimeout(() => window.dispatchEvent(new Event("resize")), 50);
          setTimeout(() => window.dispatchEvent(new Event("resize")), 300);
          setTimeout(() => window.dispatchEvent(new Event("resize")), 750);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
        ...options,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isRevealed];
}
