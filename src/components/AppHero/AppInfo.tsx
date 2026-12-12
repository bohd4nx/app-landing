import type { AppInfoProps } from "@/types";

const AppInfo = ({ version, minimumOS, releaseDate }: AppInfoProps) => {
	const parts = [
		version && `v${version}`,
		minimumOS && `iOS ${minimumOS}+`,
		releaseDate && `Updated ${releaseDate}`,
	].filter(Boolean);

	if (!parts.length) return null;
	return <p className="meta">{parts.join(" · ")}</p>;
};

export default AppInfo;
