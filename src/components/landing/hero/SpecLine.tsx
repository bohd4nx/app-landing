import { getFormatter, getTranslations } from "next-intl/server";

interface SpecLineProps {
	version?: string;
	minimumOS?: string;
	releaseDate?: string;
}

export async function SpecLine({
	version,
	minimumOS,
	releaseDate,
}: SpecLineProps) {
	const [t, format] = await Promise.all([
		getTranslations("hero.spec"),
		getFormatter(),
	]);

	const parts = [
		version && t("version", { version }),
		minimumOS && t("os", { os: minimumOS }),
		releaseDate &&
			t("updated", {
				date: format.dateTime(new Date(releaseDate), {
					year: "numeric",
					month: "short",
					day: "numeric",
				}),
			}),
	].filter(Boolean);

	if (!parts.length) return null;
	return <p className="meta">{parts.join(" · ")}</p>;
}
