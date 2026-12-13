import { getTranslations } from "next-intl/server";

export async function SkipLink() {
	const t = await getTranslations("layout");
	return (
		<a
			href="#main"
			className="control sr-only fixed left-4 top-4 z-50 px-4 py-2 text-sm focus:not-sr-only"
		>
			{t("skipLink")}
		</a>
	);
}
