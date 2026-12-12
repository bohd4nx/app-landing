import { FiCheck } from "react-icons/fi";
import type { TierCardProps } from "@/types";

const TierCard = ({ tier }: TierCardProps) => (
	<div
		className={`flex flex-col rounded-card border p-6 ${
			tier.highlighted ? "border-ink bg-surface" : "border-line bg-transparent"
		}`}
	>
		<div className="mb-6">
			<div className="mb-4 flex items-center justify-between gap-3">
				<p className="text-sm font-medium text-ink">{tier.name}</p>
				{tier.badge && <span className="meta">{tier.badge}</span>}
			</div>
			<div className="mb-3 flex items-baseline gap-1">
				<span className="text-4xl font-medium tracking-tight text-ink tabular-nums">
					{tier.price}
				</span>
				{tier.period && (
					<span className="text-sm text-ink-3">{tier.period}</span>
				)}
			</div>
			<p className="text-sm leading-relaxed text-ink-2">{tier.description}</p>
		</div>

		<ul className="mb-8 flex-1 space-y-3">
			{tier.features.map((feature) => (
				<li key={feature} className="flex items-center gap-2.5 text-sm">
					<FiCheck className="h-4 w-4 shrink-0 text-ink-3" strokeWidth={1.5} />
					<span className="text-ink-2">{feature}</span>
				</li>
			))}
		</ul>

		<a
			href={tier.ctaHref}
			className={`flex h-11 w-full items-center justify-center rounded-control text-sm font-medium transition-colors duration-150 ${
				tier.highlighted
					? "bg-accent text-accent-fg hover:opacity-90"
					: "control"
			}`}
		>
			{tier.cta}
		</a>
	</div>
);

export default TierCard;
