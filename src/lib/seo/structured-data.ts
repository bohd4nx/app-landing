import { LOCALES } from "@/i18n/config";
import type { AppInfo } from "@/lib/app";
import { SITE } from "@/lib/config/site";
import type { FaqEntry } from "@/lib/content";
import { absoluteUrl } from "./url";

export function websiteJsonLd(app: AppInfo) {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: app.name,
		url: absoluteUrl("/"),
		inLanguage: LOCALES,
	};
}

export function softwareApplicationJsonLd(app: AppInfo) {
	return {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name: app.name,
		description: app.description,
		applicationCategory: SITE.category,
		operatingSystem: SITE.operatingSystem,
		image: absoluteUrl(app.logo),
		screenshot: app.screenshots.map(absoluteUrl),
		softwareVersion: app.version,
		offers: { "@type": "Offer", price: "0", priceCurrency: SITE.currency },
		...(app.rating.count > 0 && {
			aggregateRating: {
				"@type": "AggregateRating",
				ratingValue: app.rating.score,
				ratingCount: app.rating.count,
				bestRating: 5,
			},
		}),
	};
}

export function faqPageJsonLd(items: FaqEntry[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map(({ question, answer }) => ({
			"@type": "Question",
			name: question,
			acceptedAnswer: { "@type": "Answer", text: answer },
		})),
	};
}

export function breadcrumbListJsonLd(trail: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: trail.map(({ name, path }, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			item: absoluteUrl(path),
		})),
	};
}
