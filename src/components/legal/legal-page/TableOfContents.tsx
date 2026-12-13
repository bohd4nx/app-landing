"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import type { Heading } from "@/utils/markdown";

export function TableOfContents({ headings }: { headings: Heading[] }) {
	const t = useTranslations("legal");
	const [activeId, setActiveId] = useState("");

	useEffect(() => {
		if (!headings.length) return;
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.filter((e) => e.isIntersecting);
				if (!visible.length) return;
				const sorted = visible.sort(
					(a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
				);
				setActiveId(sorted[0].target.id);
			},
			{ rootMargin: "-80px 0px -40%" },
		);
		for (const { id } of headings) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	}, [headings]);

	if (!headings.length) return null;

	return (
		<nav aria-label={t("onThisPage")} className="sticky top-24">
			<p className="mb-4 text-sm font-medium text-ink">{t("onThisPage")}</p>
			<ul className="space-y-1 border-l border-line">
				{headings.map(({ id, text, level }) => (
					<li key={id}>
						<a
							href={`#${id}`}
							onClick={(e) => {
								e.preventDefault();
								document
									.getElementById(id)
									?.scrollIntoView({ behavior: "smooth" });
							}}
							className={`-ml-px block border-l py-1.5 text-sm transition-colors duration-150 ${
								level === 3 ? "pl-6" : "pl-4"
							} ${
								activeId === id
									? "border-ink font-medium text-ink"
									: "border-transparent text-ink-2 hover:text-ink"
							}`}
						>
							{text}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
