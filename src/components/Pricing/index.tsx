import { memo } from "react";
import Section from "@/components/Section";
import type { PricingProps } from "@/types";
import TierCard from "./TierCard";

const Pricing = ({ tiers }: PricingProps) => (
	<Section id="pricing" title="Free to start, Pro when you need more" wide>
		<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
			{tiers.map((tier) => (
				<TierCard key={tier.name} tier={tier} />
			))}
		</div>
	</Section>
);

export default memo(Pricing);
