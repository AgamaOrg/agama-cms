"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Koh_Santepheap, KoHo } from "next/font/google";

const menuItems = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{ label: "Projects", href: "/projects" },

	{ label: "Blogs", href: "/blogs" },
	{ label: "Contact", href: "/contact" },
];

const koho = KoHo({
	weight: ["700"],
	subsets: ["latin"],
});

const kohSantepheap = Koh_Santepheap({
	weight: ["400", "700"],
	subsets: ["latin"],
});

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<header className="hero-nav" aria-label="Primary navigation">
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

			<nav className={`hero-nav-menu ${kohSantepheap.className}`}>
				<ul>
					{menuItems.map((item) => (
						<li key={item.label}>
							<Link href={item.href}>{item.label}</Link>
						</li>
					))}
				</ul>
			</nav>

			<a className="hero-call-button hero-call-desktop" href="#">
				<Image src="/icons/call_icon.png" alt="Call" width={16} height={16} />
				Contact us
			</a>

			<nav
				id="hero-mobile-menu"
				className={`hero-mobile-menu ${isMenuOpen ? "is-open" : ""} ${kohSantepheap.className}`}
			>
				<ul>
					{menuItems.map((item) => (
						<li key={`mobile-${item.label}`}>
							<Link href={item.href} onClick={() => setIsMenuOpen(false)}>
								{item.label}
							</Link>
						</li>
					))}
					<li>
						<a className="hero-call-button hero-call-mobile" href="#" onClick={() => setIsMenuOpen(false)}>
							<Image src="/icons/call_icon.png" alt="Call" width={16} height={16} />
							Contact us
						</a>
					</li>
				</ul>
			</nav>
		</header>
	);
}
