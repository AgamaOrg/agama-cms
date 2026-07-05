import Link from "next/link";

const pages = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{ label: "Projects", href: "/projects" },
	{ label: "Blogs", href: "/blogs" },
	{ label: "Contacts" },
];

const connect = [
	{ label: "anoemail@gmail.com", href: "mailto:anoemail@gmail.com" },
	{ label: "LinkedIn", href: "https://www.linkedin.com" },
	{ label: "Facebook", href: "https://www.facebook.com" },
	{ label: "Instagram", href: "https://www.instagram.com" },
];

const office = ["adress and open time"];

export default function Footer() {
	return (
		<footer className="footer-shell">
			<div className="footer-inner">
				<div className="footer-brand-block">
					<div className="footer-brand">AGAMA</div>
					<p className="footer-tagline">Desc here or tagline</p>
				</div>

				<div className="footer-column">
					<p className="footer-heading">PAGES</p>
					<ul className="footer-list">
						{pages.map((item) => (
							<li key={item.label}>
								{"href" in item ? (
									<Link href={item.href!}>{item.label}</Link>
								) : (
									<span className="footer-placeholder">{item.label}</span>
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
		</footer>
	);
}
