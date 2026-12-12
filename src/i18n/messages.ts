import common from "../../messages/en/common.json";
import faq from "../../messages/en/faq.json";
import features from "../../messages/en/features.json";
import hero from "../../messages/en/hero.json";
import layout from "../../messages/en/layout.json";
import legal from "../../messages/en/legal.json";
import pricing from "../../messages/en/pricing.json";
import reviews from "../../messages/en/reviews.json";
import screenshots from "../../messages/en/screenshots.json";
import seo from "../../messages/en/seo.json";
import site from "../../messages/en/site.json";

// One file per namespace; a new language mirrors the folder and swaps the imports above.
export const messages = {
	common,
	faq,
	features,
	hero,
	layout,
	legal,
	pricing,
	reviews,
	screenshots,
	seo,
	site,
};

export type Messages = typeof messages;
