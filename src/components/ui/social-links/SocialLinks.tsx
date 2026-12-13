import type { SocialLink } from "@/lib/config/site";
import { getIcon } from "@/utils/icons";

export function SocialLinks({ items }: { items: SocialLink[] }) {
	return (
		<>
			{items.map((item) => {
				const Icon = getIcon(item.icon);
				return (
					<a
						key={item.label}
						href={item.url}
						target="_blank"
						rel="noopener noreferrer"
						className="control flex h-10 w-10 items-center justify-center"
						aria-label={item.label}
						title={item.label}
					>
						<Icon className="h-4 w-4 text-ink-2" />
					</a>
				);
			})}
		</>
	);
}
