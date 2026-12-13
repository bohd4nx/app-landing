import "server-only";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { LOCALES, OPEN_GRAPH_LOCALES } from "@/i18n/config";
import { type AppInfo, getAppInfo } from "@/lib/app";
import { LEGAL_PATHS, type LegalSlug } from "@/lib/config/nav";
import { SITE, STORE } from "@/lib/config/site";

const languageAlternates = (path: string): Metadata["alternates"] => ({
	canonical: path,
	languages: {
		"x-default": path,
		...Object.fromEntries(LOCALES.map((locale) => [locale, path])),
	},
});

const baseOpenGraph = (locale: keyof typeof OPEN_GRAPH_LOCALES, app: AppInfo) =>
	({
		type: "website",
		locale: OPEN_GRAPH_LOCALES[locale],
		siteName: app.name,
	}) as const;

async function applyTitleTemplate(app: AppInfo, title: string) {
	const seo = await getTranslations("seo");
	return seo("titleTemplate", { site: app.name }).replace("%s", title);
}

// A page's openGraph replaces the layout's whole object instead of merging into it,
// so every page states the shared fields again through here.
async function socialMetadata(
	title: string,
	description: string,
	path: string,
) {
	const [locale, app] = await Promise.all([getLocale(), getAppInfo()]);
	return {
		openGraph: {
			...baseOpenGraph(locale, app),
			title,
			description,
			url: path,
		},
		twitter: { card: "summary_large_image", title, description },
	} satisfies Metadata;
}

export async function rootMetadata(): Promise<Metadata> {
	const [app, seo, locale] = await Promise.all([
		getAppInfo(),
		getTranslations("seo"),
		getLocale(),
	]);

	return {
		metadataBase: new URL(SITE.url),
		title: {
			default: seo("title", { site: app.name, tagline: app.tagline }),
			template: seo("titleTemplate", { site: app.name }),
		},
		description: app.description,
		applicationName: app.name,
		category: SITE.category,
		robots: {
			index: true,
			follow: true,
			googleBot: { "max-image-preview": "large", "max-snippet": -1 },
		},
		appleWebApp: { capable: true, title: app.name, statusBarStyle: "default" },
		// A placeholder ID would show some other app's banner in iOS Safari.
		itunes: STORE.fetchRealData
			? { appId: String(STORE.appStoreAppId) }
			: undefined,
		// iOS turns numbers in the copy into phone links of its own.
		formatDetection: { telephone: false, email: false, address: false },
		openGraph: baseOpenGraph(locale, app),
		twitter: { card: "summary_large_image" },
	};
}

export async function homeMetadata(): Promise<Metadata> {
	const [app, seo] = await Promise.all([getAppInfo(), getTranslations("seo")]);
	const title = seo("title", { site: app.name, tagline: app.tagline });
	return {
		title: { absolute: title },
		description: app.description,
		alternates: languageAlternates("/"),
		...(await socialMetadata(title, app.description, "/")),
	};
}

export async function legalMetadata(slug: LegalSlug): Promise<Metadata> {
	const [app, legal] = await Promise.all([
		getAppInfo(),
		getTranslations("legal"),
	]);
	const path = LEGAL_PATHS[slug];
	const title = legal(`${slug}.title`);
	const description = legal(`${slug}.description`, { site: app.name });
	return {
		title,
		description,
		alternates: languageAlternates(path),
		...(await socialMetadata(
			await applyTitleTemplate(app, title),
			description,
			path,
		)),
	};
}

export async function notFoundMetadata(): Promise<Metadata> {
	const [app, seo] = await Promise.all([getAppInfo(), getTranslations("seo")]);
	return {
		title: {
			absolute: await applyTitleTemplate(app, seo("notFound.title")),
		},
		description: seo("notFound.description"),
	};
}
