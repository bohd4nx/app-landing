"use client";

import { useTranslations } from "next-intl";
import { StatusPage } from "@/components/layout/status-page";

export default function ErrorPage({ reset }: { reset: () => void }) {
	const t = useTranslations("layout.error");

	return (
		<StatusPage title={t("title")} body={t("body")}>
			<button
				type="button"
				onClick={reset}
				className="btn-accent inline-flex h-11 items-center px-5 text-sm font-medium"
			>
				{t("retry")}
			</button>
		</StatusPage>
	);
}
