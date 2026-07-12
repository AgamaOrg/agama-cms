import Link from "next/link";

const pages = [
	{ label: "Work", href: "/work" },
	{ label: "Services", href: "/services" },
	{ label: "About", href: "/about" },
	{ label: "Journal", href: "/journal" },
];

const connect = [
	{ label: "hello@alania.studio", href: "mailto:hello@alania.studio" },
	{ label: "Instagram", href: "https://www.instagram.com" },
	{ label: "Behance", href: "https://www.behance.net" },
];

const office = [
	"Manila, PH",
	"8:00 AM — 5:00 PM"
];

export default function Footer() {
	return (
		<footer className="footer-shell">
			<div className="footer-inner">
				<div className="footer-brand-block">
					<div className="footer-brand">Agama</div>
					<p className="footer-tagline">
						Description here or tagline. Lorem Ipsum blabla skrtttttttttttt 
					</p>
				</div>

				<div className="footer-column">
					<p className="footer-heading">PAGES</p>
					<ul className="footer-list">
						{pages.map((item) => (
							<li key={item.label}>
								{"href" in item ? (
									<Link href={item.href!}>{item.label}</Link>
								) : (
									<span className="footer-placeholder">{item}</span>
								)}
							</li>
						))}
					</ul>
				</div>

				<div className="footer-column">
					<p className="footer-heading">CONNECT</p>
					<ul className="footer-list">
						{connect.map((item) => (
							<li key={item.label}>
								<a href={item.href}>{item.label}</a>
							</li>
						))}
					</ul>
				</div>

				<div className="footer-column">
					<p className="footer-heading">OFFICE</p>
					<ul className="footer-list">
						{office.map((item) => (
							<li key={item}>
								<span className="footer-placeholder">{item}</span>
							</li>
						))}
					</ul>
				</div>
			</div>

			<div className="footer-divider" aria-hidden="true" />

			<div className="footer-bottom">
				<p>© 2024 ALANIA STUDIO. ALL RIGHTS RESERVED.</p>
				<div className="footer-bottom-links">
					<Link href="/privacy">PRIVACY POLICY</Link>
					<Link href="/terms">TERMS</Link>
				</div>
			</div>
		</footer>
	);
}
