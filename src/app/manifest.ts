import type { MetadataRoute } from "next";
import { getLocale } from "next-intl/server";
import { getAppInfo } from "@/lib/app";
import { COLORS } from "@/lib/brand/colors";
import { SITE } from "@/lib/config/site";

export const dynamic = "force-static";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
	const [app, locale] = await Promise.all([getAppInfo(), getLocale()]);

	return {
		name: app.name,
		short_name: app.name,
		description: app.description,
		id: "/",
		lang: locale,
		dir: "ltr",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: COLORS.bg,
		theme_color: COLORS.bg,
		categories: SITE.manifestCategories,
		// Maskable: full-bleed, mark inside the safe circle.
		icons: [
			{
				src: "/icon-192.png",
				sizes: "192x192",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/icon-512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/icon-maskable-512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
	};
}
