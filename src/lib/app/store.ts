import "server-only";
import { SITE, STORE } from "@/lib/config/site";
import type { AppInfo } from "./app-info";

export type StoreInfo = Partial<Omit<AppInfo, "tagline" | "screenshots">>;

async function lookupAppleApp(appId: number) {
	const res = await fetch(
		`https://itunes.apple.com/lookup?id=${appId}&country=us&entity=software`,
		{ signal: AbortSignal.timeout(10_000) },
	);
	if (!res.ok) throw new Error(`iTunes lookup answered ${res.status}`);
	const json = await res.json();
	return json.results?.[0];
}

function truncateSentences(description: string): string {
	const sentences = description.split(/(?<=[.!?])\s+/);
	return sentences.length <= 2 ? description : sentences.slice(0, 2).join(" ");
}

export async function fetchStoreInfo(): Promise<StoreInfo> {
	if (!STORE.fetchRealData) return {};

	try {
		const data = await lookupAppleApp(STORE.appStoreAppId);

		if (!data) {
			console.error("No app data found for ID:", STORE.appStoreAppId);
			return {};
		}

		return {
			name: data.trackName || data.trackCensoredName,
			description: truncateSentences(data.description ?? ""),
			logo: data.artworkUrl512 || data.artworkUrl100,
			rating: {
				score: Math.round(data.averageUserRating * 10) / 10 || 0,
				count: data.userRatingCount || 0,
			},
			ageRating: data.contentAdvisoryRating || "4+",
			version: data.version,
			minimumOS: data.minimumOsVersion,
			releaseDate: data.currentVersionReleaseDate,
			storeLinks: {
				apple: data.trackViewUrl || SITE.storeLinks.apple,
				google: SITE.storeLinks.google,
			},
		};
	} catch (error) {
		console.error("Error fetching store data:", error);
		return {};
	}
}
