import { messages } from "@/i18n/messages";
import { getAppInfo } from "@/lib/app";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/brand/og-image";

// `alt` is read without a request, so it cannot go through getTranslations.
export const alt = `${messages.site.name}: ${messages.site.tagline}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default async function OpenGraphImage() {
	const app = await getAppInfo();
	return renderOgImage({
		name: app.name,
		title: app.name,
		subtitle: app.tagline,
		screenshot: app.screenshots[0],
	});
}
