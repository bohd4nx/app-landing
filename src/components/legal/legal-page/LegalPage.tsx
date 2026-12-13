import { getFormatter, getTranslations } from "next-intl/server";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { LEGAL_PATHS, type LegalSlug } from "@/lib/config/nav";
import { loadLegalDocument } from "@/lib/content";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { TableOfContents } from "./TableOfContents";

export async function LegalPage({ slug }: { slug: LegalSlug }) {
	const [t, tl, format, { html, headings }] = await Promise.all([
		getTranslations("layout.breadcrumbs"),
		getTranslations("legal"),
		getFormatter(),
		loadLegalDocument(slug),
	]);
	const title = tl(`${slug}.title`);
	const path = LEGAL_PATHS[slug];
	const updated = format.dateTime(new Date(tl(`${slug}.updated`)), {
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	return (
		<main id="main" className="px-5 pb-8 pt-8 md:px-8 md:pt-12">
			<JsonLd
				data={breadcrumbListJsonLd([
					{ name: t("home"), path: "/" },
					{ name: title, path },
				])}
			/>
			<Breadcrumbs items={[{ label: title }]} />

			<header className="mb-10 border-b border-line pb-8">
				<h1 className="mb-3 text-4xl font-medium tracking-[-0.035em] text-ink md:text-5xl">
					{title}
				</h1>
				<p className="meta">{tl("lastUpdated", { date: updated })}</p>
			</header>

			<div className="flex gap-16">
				<article className="min-w-0 flex-1">
					<div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
				</article>
				<aside className="hidden w-64 shrink-0 xl:block">
					<TableOfContents headings={headings} />
				</aside>
			</div>
		</main>
	);
}
