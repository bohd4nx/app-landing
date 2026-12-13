import { ImageResponse } from "next/og";
import { COLORS } from "./colors";

// Same geometry as public/logo.svg and app/icon.svg.
export function AppMark({
	size,
	rounded = false,
}: {
	size: number;
	rounded?: boolean;
}) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 32 32"
			fill="none"
			role="img"
			aria-label="App icon"
		>
			<rect width="32" height="32" rx={rounded ? 8 : 0} fill={COLORS.accent} />
			<rect
				x="7"
				y="7"
				width="14"
				height="14"
				rx="4"
				fill="#fff"
				fillOpacity="0.45"
			/>
			<rect x="11" y="11" width="14" height="14" rx="4" fill="#fff" />
		</svg>
	);
}

export const renderAppIcon = (size: number) =>
	new ImageResponse(<AppMark size={size} />, { width: size, height: size });
