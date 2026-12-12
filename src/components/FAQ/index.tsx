import { memo } from "react";
import Section from "@/components/Section";
import type { FAQProps } from "@/types";
import FAQCard from "./FAQCard";

const FAQ = ({ items }: FAQProps) => (
	<Section id="faq" title="Common questions">
		<div className="divide-y divide-line border-y border-line">
			{items.map((item) => (
				<FAQCard key={item.question} item={item} />
			))}
		</div>
	</Section>
);

export default memo(FAQ);
