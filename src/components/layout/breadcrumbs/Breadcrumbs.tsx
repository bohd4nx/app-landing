import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FiChevronRight, FiHome } from "react-icons/fi";

interface BreadcrumbsProps {
	items: { label: string; href?: string }[];
}

export async function Breadcrumbs({ items }: BreadcrumbsProps) {
	const t = await getTranslations("layout.breadcrumbs");

	return (
		<nav
			aria-label={t("label")}
			className="mb-8 flex items-center gap-2 text-sm text-ink-2"
		>
			<Link
				href="/"
				aria-label={t("home")}
				className="-ml-2 p-2 transition-colors hover:text-ink"
			>
				<FiHome className="h-4 w-4" strokeWidth={1.5} />
			</Link>
			{items.map(({ label, href }) => (
				<div key={label} className="flex items-center gap-2">
					<FiChevronRight className="h-4 w-4 text-ink-3" strokeWidth={1.5} />
					{href ? (
						<Link
							href={href}
							className="font-medium transition-colors hover:text-ink"
						>
							{label}
						</Link>
					) : (
						<span aria-current="page" className="font-medium text-ink">
							{label}
						</span>
					)}
				</div>
			))}
		</nav>
	);
}
