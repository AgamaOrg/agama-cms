"use client";

import { useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * When Lenis is active, use its own API to snap to top instantly.
 * Must be rendered inside <ReactLenis> so useLenis() can read the instance.
 */
function LenisScrollResetter() {
	const lenis = useLenis();
	const pathname = usePathname();

	useEffect(() => {
		if (!lenis) return;
		// 1. Instantly snap to top without lerp
		lenis.scrollTo(0, { immediate: true, force: true });
		lenis.resize();

		// 2. Periodically recalculate scroll bounds while the route finishes mounting & revealing
		const timeouts = [20, 60, 150, 300, 600, 1200].map((delay) =>
			setTimeout(() => {
				lenis.resize();
				window.dispatchEvent(new Event("resize"));
			}, delay)
		);

		// 3. Observe body height changes so limit never gets locked prematurely
		const observer = new ResizeObserver(() => {
			lenis.resize();
		});
		if (document.body) {
			observer.observe(document.body);
		}

		return () => {
			timeouts.forEach((t) => clearTimeout(t));
			observer.disconnect();
		};
	}, [pathname, lenis]);

	return null;
}

/**
 * Mobile / no-Lenis fallback.
 * Temporarily overrides scroll-behavior so window.scrollTo snaps,
 * then restores the inline style (the CSS still provides smooth for anchors).
 */
function NativeScrollResetter() {
	const pathname = usePathname();

	useEffect(() => {
		const html = document.documentElement;
		const prev = html.style.scrollBehavior;
		html.style.scrollBehavior = "auto";
		window.scrollTo(0, 0);
		html.style.scrollBehavior = prev;

		const timeouts = [20, 60, 150, 300, 600, 1200].map((delay) =>
			setTimeout(() => {
				window.dispatchEvent(new Event("resize"));
			}, delay)
		);

		return () => {
			timeouts.forEach((t) => clearTimeout(t));
		};
	}, [pathname]);

	return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
	const [isDesktop, setIsDesktop] = useState(false);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(min-width: 861px)");
		const updateViewport = () => setIsDesktop(mediaQuery.matches);
		updateViewport();
		mediaQuery.addEventListener("change", updateViewport);
		return () => mediaQuery.removeEventListener("change", updateViewport);
	}, []);

	if (!isDesktop) {
		return (
			<>
				<NativeScrollResetter />
				{children}
			</>
		);
	}

	return (
		<ReactLenis
			root
			autoRaf
			options={{
				lerp: 0.08,
				wheelMultiplier: 0.8,
				syncTouch: false,
				gestureOrientation: "vertical",
				overscroll: true,
				stopInertiaOnNavigate: true,
			}}
		>
			<LenisScrollResetter />
			{children}
		</ReactLenis>
	);
}
