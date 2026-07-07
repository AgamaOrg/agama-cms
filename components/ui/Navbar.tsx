"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { KoHo, Public_Sans } from "next/font/google";
import { navItems } from "../../lib/constants/navigation";

const koho = KoHo({
	weight: ["700"],
	subsets: ["latin"],
});

const publicSans = Public_Sans({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
});

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isVisible, setIsVisible] = useState(true);
	const [isScrolled, setIsScrolled] = useState(false);
	const [lastScrollY, setLastScrollY] = useState(0);
	const pathname = usePathname();

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY;

			if (currentScrollY > 20) {
				setIsScrolled(true);
			} else {
				setIsScrolled(false);
			}

			if (currentScrollY > lastScrollY && currentScrollY > 100) {
				// Scrolling down
				setIsVisible(false);
			} else {
				// Scrolling up
				setIsVisible(true);
			}

			setLastScrollY(currentScrollY);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, [lastScrollY]);

	const isActiveRoute = (href: string) => {
		if (href === "/") {
			return pathname === "/";
		}

		return pathname === href || pathname.startsWith(`${href}/`);
	};

	return (
		<>
			{/* Placeholder to prevent layout shift when header becomes fixed */}
			<div className="nav-placeholder" aria-hidden="true" />

			<header
				className={`fixed-navbar-wrapper ${isScrolled ? "scrolled" : ""} ${isVisible ? "" : "hidden-nav"}`}
			>
				<div className="hero-nav" aria-label="Primary navigation">
					<p className={`hero-brand ${koho.className}`}>AGAMA</p>

					<button
						type="button"
						className="hero-menu-toggle"
						aria-expanded={isMenuOpen}
						aria-controls="hero-mobile-menu"
						aria-label="Toggle navigation menu"
						onClick={() => setIsMenuOpen((prev) => !prev)}
					>
						<span />
						<span />
						<span />
					</button>

					<nav className={`hero-nav-menu ${publicSans.className}`}>
						<ul>
							{navItems.map((item) => (
								<li key={item.label}>
									<Link
										href={item.href}
										className={`hero-nav-link${isActiveRoute(item.href) ? " hero-nav-link--active" : ""}`}
										aria-current={isActiveRoute(item.href) ? "page" : undefined}
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<a className="hero-call-button hero-call-desktop" href="/contact">
						<Image src="/icons/call_icon.png" alt="Call" width={16} height={16} />
						Contact us
					</a>

					<nav
						id="hero-mobile-menu"
						className={`hero-mobile-menu ${isMenuOpen ? "is-open" : ""} ${publicSans.className}`}
					>
						<ul>
							{navItems.map((item) => (
								<li key={`mobile-${item.label}`}>
									<Link
										href={item.href}
										onClick={() => setIsMenuOpen(false)}
										className={`hero-nav-link${isActiveRoute(item.href) ? " hero-nav-link--active" : ""}`}
										aria-current={isActiveRoute(item.href) ? "page" : undefined}
									>
										{item.label}
									</Link>
								</li>
							))}
							<li>
								<a className="hero-call-button hero-call-mobile" href="/contact" onClick={() => setIsMenuOpen(false)}>
									<Image src="/icons/call_icon.png" alt="Call" width={16} height={16} />
									Contact us
								</a>
							</li>
						</ul>
					</nav>
				</div>
			</header>
		</>
	);
}
