"use client";

import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export default function SmoothScroll({ children }: { children: ReactNode }) {
	const [isDesktop, setIsDesktop] = useState(false);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(min-width: 861px)");

		const updateViewport = () => {
			setIsDesktop(mediaQuery.matches);
		};

		updateViewport();
		mediaQuery.addEventListener("change", updateViewport);

		return () => mediaQuery.removeEventListener("change", updateViewport);
	}, []);

	if (!isDesktop) {
		return <>{children}</>;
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
			{children}
		</ReactLenis>
	);
}
