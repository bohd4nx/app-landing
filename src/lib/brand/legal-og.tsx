import { messages } from "@/i18n/messages";
import { getAppInfo } from "@/lib/app";
import type { LegalSlug } from "@/lib/config/nav";
import { renderOgImage } from "./og-image";

export async function renderLegalOgImage(slug: LegalSlug) {
	const app = await getAppInfo();
	return renderOgImage({
		name: app.name,
		title: messages.legal[slug].title,
		subtitle: app.tagline,
	});
}
