"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "../components/testimonialsData";

export function useTestimonyCarousel() {
	const [index, setIndex] = useState(0);
	const [direction, setDirection] = useState(1);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	function startAutoRotate() {
		if (intervalRef.current) {
			clearInterval(intervalRef.current);
		}

		intervalRef.current = setInterval(() => {
			setDirection(1);
			setIndex((currentIndex) => (currentIndex + 1) % testimonials.length);
		}, 5000);
	}

	useEffect(() => {
		startAutoRotate();

		return () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
			}
		};
	}, []);

	function handlePrev() {
		setDirection(-1);
		setIndex((currentIndex) => (currentIndex - 1 + testimonials.length) % testimonials.length);
		startAutoRotate();
	}

	function handleNext() {
		setDirection(1);
		setIndex((currentIndex) => (currentIndex + 1) % testimonials.length);
		startAutoRotate();
	}

	return {
		index,
		direction,
		testimonial: testimonials[index],
		handlePrev,
		handleNext,
	};
}