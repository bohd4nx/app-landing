import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { getFeatures } from "@/lib/content";
import { FeatureItem } from "./FeatureItem";

export async function Features() {
	const [t, items] = await Promise.all([
		getTranslations("features"),
		getFeatures(),
	]);
	if (!items.length) return null;

	return (
		<Section id="features" title={t("title")}>
			<div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
				{items.map((feature) => (
					<FeatureItem key={feature.title} feature={feature} />
				))}
			</div>
		</Section>
	);
}
