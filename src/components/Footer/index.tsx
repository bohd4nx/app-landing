import StoreButtons from "@/components/AppHero/StoreButtons";
import SocialLinks from "@/components/SocialLinks";
import { site } from "@/config";
import type { FooterProps } from "@/types";
import { LEGAL_LINKS, NAV_LINKS } from "./links";

const linkClass =
	"inline-block py-1.5 text-sm text-ink-2 transition-colors duration-150 hover:text-ink";

const Column = ({
	title,
	links,
}: {
	title: string;
	links: { label: string; href: string }[];
}) => (
	<div className="flex flex-col gap-2">
		<p className="mb-1 text-sm font-medium text-ink">{title}</p>
		<nav className="flex flex-col">
			{links.map(({ label, href }) => (
				<a key={label} href={href} className={linkClass}>
					{label}
				</a>
			))}
		</nav>
	</div>
);

const Footer = ({ name, logo }: FooterProps) => (
	<footer className="border-t border-line px-5 pb-8 pt-12 md:px-8 md:pt-16">
		<div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-x-12">
			<div className="col-span-2 flex flex-col gap-5 md:col-span-1">
				<a href="/" className="flex items-center gap-3">
					<img
						src={logo}
						alt={`${name} logo`}
						className="h-10 w-10 rounded-control border border-line object-cover"
					/>
					<span className="text-base font-medium tracking-tight text-ink">
						{name}
					</span>
				</a>
				<p className="max-w-xs text-sm leading-relaxed text-ink-2">
					{site.description}
				</p>
				<StoreButtons storeLinks={site.storeLinks} compact />
			</div>

			<Column title="Product" links={NAV_LINKS} />
			<Column title="Legal" links={LEGAL_LINKS} />

			<div className="col-span-2 flex flex-col gap-3 md:col-span-1 md:items-end">
				<p className="mb-1 text-sm font-medium text-ink">Follow us</p>
				<div className="flex flex-wrap gap-2 md:justify-end">
					<SocialLinks items={site.social} />
				</div>
			</div>
		</div>

		<p className="meta mt-12">
			© {new Date().getFullYear()} {name}. All rights reserved.
		</p>
	</footer>
);

export default Footer;
