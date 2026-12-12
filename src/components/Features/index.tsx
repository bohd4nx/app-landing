import { memo } from "react";
import Section from "@/components/Section";
import type { FeaturesProps } from "@/types";
import FeatureCard from "./FeatureCard";

const Features = ({ items }: FeaturesProps) => (
	<Section id="features" title="What's inside">
		<div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
			{items.map((feature) => (
				<FeatureCard key={feature.title} feature={feature} />
			))}
		</div>
	</Section>
);

export default memo(Features);
