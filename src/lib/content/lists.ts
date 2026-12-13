import { getTranslations } from "next-intl/server";
import { fillPlaceholders } from "./placeholders";

export interface Feature {
	title: string;
	description: string;
	icon: string;
}

export interface Tier {
	name: string;
	price: string;
	period?: string;
	description: string;
	features: string[];
	cta: string;
	ctaHref: string;
	highlighted?: boolean;
	badge?: string;
}

export interface Review {
	author: string;
	rating: number;
	text: string;
}

export interface FaqEntry {
	question: string;
	answer: string;
}

// Lists are read raw: a message with several fields is data, not a sentence to format.
async function getMessageList<T>(
	namespace: "features" | "pricing" | "reviews" | "faq",
) {
	const items = (await getTranslations(namespace)).raw("items");
	if (!Array.isArray(items)) {
		throw new TypeError(`messages "${namespace}.items" must be an array`);
	}
	return fillPlaceholders(items as T[]);
}

export const getFeatures = () => getMessageList<Feature>("features");
export const getPricingTiers = () => getMessageList<Tier>("pricing");
export const getReviews = () => getMessageList<Review>("reviews");
export const getFaqEntries = () => getMessageList<FaqEntry>("faq");
