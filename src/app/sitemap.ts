import type { MetadataRoute } from "next";
import { LEGAL_LINKS } from "@/lib/config/nav";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	return [
		{
			url: absoluteUrl("/"),
			lastModified: now,
			changeFrequency: "monthly",
			priority: 1,
		},
		...LEGAL_LINKS.map(({ href }) => ({
			url: absoluteUrl(href),
			lastModified: now,
			changeFrequency: "yearly" as const,
			priority: 0.3,
		})),
	];
}
