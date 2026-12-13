import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { getFaqEntries } from "@/lib/content";
import { FaqItem } from "./FaqItem";

export async function Faq() {
	const [t, items] = await Promise.all([
		getTranslations("faq"),
		getFaqEntries(),
	]);
	if (!items.length) return null;

	return (
		<Section id="faq" title={t("title")}>
			<div className="divide-y divide-line border-y border-line">
				{items.map((item) => (
					<FaqItem key={item.question} item={item} />
				))}
			</div>
		</Section>
	);
}
