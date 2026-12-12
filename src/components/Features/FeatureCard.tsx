import { getIcon } from "@/getIcon";
import type { FeatureCardProps } from "@/types";

const FeatureCard = ({ feature }: FeatureCardProps) => {
	const Icon = getIcon(feature.icon);
	return (
		<div className="border-t border-line py-6 first:border-t-0 md:[&:nth-child(2)]:border-t-0">
			<div className="mb-3 flex items-center gap-2.5">
				{Icon && <Icon className="h-4.5 w-4.5 text-ink-2" strokeWidth={1.5} />}
				<h3 className="text-base font-medium text-ink">{feature.title}</h3>
			</div>
			<p className="pl-7 text-[15px] leading-relaxed text-ink-2">
				{feature.description}
			</p>
		</div>
	);
};

export default FeatureCard;
