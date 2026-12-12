import { FiChevronRight, FiHome } from "react-icons/fi";
import type { BreadcrumbsProps } from "@/types";

const Breadcrumbs = ({ items }: BreadcrumbsProps) => (
	<nav className="mb-8 flex items-center gap-2 text-sm text-ink-2">
		<a href="/" className="-ml-2 p-2 transition-colors hover:text-ink">
			<FiHome className="h-4 w-4" strokeWidth={1.5} />
		</a>
		{items.map(({ label, href }) => (
			<div key={label} className="flex items-center gap-2">
				<FiChevronRight className="h-4 w-4 text-ink-3" strokeWidth={1.5} />
				{href ? (
					<a
						href={href}
						className="font-medium transition-colors hover:text-ink"
					>
						{label}
					</a>
				) : (
					<span className="font-medium text-ink">{label}</span>
				)}
			</div>
		))}
	</nav>
);

export default Breadcrumbs;
