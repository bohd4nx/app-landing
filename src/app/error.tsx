"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { StatusPage } from "@/components/layout/status-page";

export default function ErrorPage({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const t = useTranslations("layout.error");

	useEffect(() => {
		console.error(error);
	}, [error]);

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
