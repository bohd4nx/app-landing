import Link from "next/link";

interface FooterColumnProps {
	title: string;
	className?: string;
	children: React.ReactNode;
}

interface FooterLinksProps {
	title: string;
	links: { label: string; href: string }[];
}

export function FooterColumn({
	title,
	className = "",
	children,
}: FooterColumnProps) {
	return (
		<div className={`flex flex-col gap-2 ${className}`}>
			<p className="mb-1 text-sm font-medium text-ink">{title}</p>
			{children}
		</div>
	);
}

export function FooterLinks({ title, links }: FooterLinksProps) {
	return (
		<FooterColumn title={title}>
			<nav aria-label={title} className="flex flex-col">
				{links.map(({ label, href }) => (
					<Link
						key={href}
						href={href}
						className="inline-block py-1.5 text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
					>
						{label}
					</Link>
				))}
			</nav>
		</FooterColumn>
	);
}
