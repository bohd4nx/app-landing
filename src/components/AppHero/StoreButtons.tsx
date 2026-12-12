import { FaApple, FaGooglePlay } from "react-icons/fa";
import type { StoreButtonsProps } from "@/types";

const StoreButtons = ({ storeLinks, compact = false }: StoreButtonsProps) => {
	const size = compact ? "h-10 px-3.5" : "h-12 px-5";
	const label = compact ? "text-xs" : "text-sm";

	return (
		<div className="flex flex-col gap-3 xs:flex-row">
			<a
				href={storeLinks.apple}
				target="_blank"
				rel="noopener noreferrer"
				className={`flex items-center gap-3 rounded-control bg-accent text-accent-fg transition-opacity duration-150 hover:opacity-90 active:opacity-80 ${size}`}
			>
				<FaApple className="h-5 w-5 shrink-0" />
				<span className="text-left">
					<span className="block text-[11px] leading-tight opacity-70">
						Download on the
					</span>
					<span className={`block font-medium leading-tight ${label}`}>
						App Store
					</span>
				</span>
			</a>
			<a
				href={storeLinks.google}
				target="_blank"
				rel="noopener noreferrer"
				className={`control flex items-center gap-3 ${size}`}
			>
				<FaGooglePlay className="h-5 w-5 shrink-0 text-ink-2" />
				<span className="text-left">
					<span className="block text-[11px] leading-tight text-ink-3">
						Get it on
					</span>
					<span className={`block font-medium leading-tight ${label}`}>
						Google Play
					</span>
				</span>
			</a>
		</div>
	);
};

export default StoreButtons;
