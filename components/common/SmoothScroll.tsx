"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

function LenisScrollResetter() {
	const lenis = useLenis();
	const pathname = usePathname();

	useEffect(() => {
		if (!lenis) return;
		lenis.scrollTo(0, { immediate: true, force: true });
		lenis.resize();

		const timeouts = [20, 60, 150, 300, 600, 1200].map((delay) =>
			setTimeout(() => {
				lenis.resize();
				window.dispatchEvent(new Event("resize"));
			}, delay)
		);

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

export default function SmoothScroll({ children }: { children: ReactNode }) {
	return (
		<ReactLenis
			root
			autoRaf
			options={{
				lerp: 0.08,
				wheelMultiplier: 0.8,
				syncTouch: true,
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
