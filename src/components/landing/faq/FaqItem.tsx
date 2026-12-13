import { FiPlus } from "react-icons/fi";
import type { FaqEntry } from "@/lib/content";

export function FaqItem({ item }: { item: FaqEntry }) {
	return (
		<details className="group">
			<summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
				{item.question}
				<FiPlus
					className="h-4 w-4 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-45"
					strokeWidth={1.5}
					aria-hidden
				/>
			</summary>
			<p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-ink-2">
				{item.answer}
			</p>
		</details>
	);
}
