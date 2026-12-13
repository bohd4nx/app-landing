import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { getPricingTiers } from "@/lib/content";
import { TierCard } from "./TierCard";

export async function Pricing() {
	const [t, tiers] = await Promise.all([
		getTranslations("pricing"),
		getPricingTiers(),
	]);
	if (!tiers.length) return null;

	return (
		<Section id="pricing" title={t("title")} stacked>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{tiers.map((tier) => (
					<TierCard key={tier.name} tier={tier} />
				))}
			</div>
		</Section>
	);
}
