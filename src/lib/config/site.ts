// A static build has no request to read the origin from: it comes from SITE_URL,
// or from the variables Vercel and Netlify set on their builds.
function resolveSiteUrl() {
	const env = process.env;
	const url =
		env.SITE_URL ||
		(env.VERCEL_PROJECT_PRODUCTION_URL &&
			`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
		(env.NETLIFY && env.URL) ||
		"https://your-domain.com";
	return url.replace(/\/+$/, "");
}

export interface SocialLink {
	url: string;
	icon: string;
	label: string;
}

// Facts about the app. Everything people read lives in `messages/<locale>/`.
export const SITE = {
	url: resolveSiteUrl(),
	supportEmail: "support@example.com",
	logo: "/logo.svg",
	// schema.org applicationCategory, and the manifest's own list of categories.
	category: "ProductivityApplication",
	manifestCategories: ["productivity", "utilities"],
	operatingSystem: "iOS, Android",
	// An empty link hides its store button.
	storeLinks: { apple: "#", google: "#" },
	// The app is free to download; paid plans are in-app, so the structured data says price 0.
	currency: "USD",
	// A count of 0 hides the rating everywhere, structured data included.
	rating: { score: 4.8, count: 1200 },
	ageRating: "4+",
	version: "1.0.0",
	minimumOS: "13.0",
	minimumAndroid: "8.0",
	releaseDate: "2026-01-10",
	// An empty list hides the "Follow us" column.
	social: [
		{ url: "#", icon: "RiInstagramFill", label: "Instagram" },
		{ url: "#", icon: "RiTelegram2Fill", label: "Telegram" },
		{ url: "#", icon: "RiTwitterXFill", label: "X (Twitter)" },
	] satisfies SocialLink[],
	// The first one is the hero, the rest fill the gallery. 9:19.5 portrait.
	screenshots: [
		"/assets/screenshots/1.webp",
		"/assets/screenshots/2.webp",
		"/assets/screenshots/3.webp",
		"/assets/screenshots/4.webp",
		"/assets/screenshots/5.webp",
		"/assets/screenshots/6.webp",
		"/assets/screenshots/7.webp",
		"/assets/screenshots/8.webp",
		"/assets/screenshots/9.webp",
		"/assets/screenshots/10.webp",
	],
};

export const STORE = {
	/** Replaces the site config with live App Store data at build time. */
	fetchRealData: false,
	/** Numeric App Store ID, without the "id" prefix. */
	appStoreAppId: 0,
} as const;
