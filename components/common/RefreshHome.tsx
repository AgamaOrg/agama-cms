"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function RefreshHome() {
	const pathname = usePathname();
	const router = useRouter();
	const handledReloadRef = useRef(false);

	useEffect(() => {
		if (handledReloadRef.current) {
			return;
		}

		const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
		const isReload = navigationEntry?.type === "reload";

		if (!isReload) {
			return;
		}

		handledReloadRef.current = true;

		if (pathname !== "/") {
			router.replace("/", { scroll: true });
			return;
		}

		window.scrollTo({ top: 0, left: 0, behavior: "auto" });
	}, [pathname, router]);

	return null;
}