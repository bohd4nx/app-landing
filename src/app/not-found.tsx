import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FiArrowLeft } from "react-icons/fi";
import { StatusPage } from "@/components/layout/status-page";
import { notFoundMetadata } from "@/lib/seo";

export const generateMetadata = notFoundMetadata;

export default async function NotFound() {
	const t = await getTranslations("layout.notFound");

	return (
		<StatusPage code={t("code")} title={t("title")} body={t("body")}>
			<Link
				href="/"
				className="btn-accent inline-flex h-11 items-center gap-2 px-5 text-sm font-medium"
			>
				<FiArrowLeft className="h-4 w-4" strokeWidth={1.5} />
				{t("back")}
			</Link>
		</StatusPage>
	);
}
