import { messages } from "@/i18n/messages";
import { renderLegalOgImage } from "@/lib/brand/legal-og";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/brand/og-image";

export const alt = messages.legal.privacy.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default () => renderLegalOgImage("privacy");
