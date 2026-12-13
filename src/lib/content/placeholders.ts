import "server-only";
import { getAppInfo } from "@/lib/app";
import { SITE } from "@/lib/config/site";

// Copy and legal text name the app, the contact and the OS versions with {tokens}, so each lives in one place.
export async function fillPlaceholders<T>(value: T): Promise<T> {
	const app = await getAppInfo();
	const tokens: Record<string, string> = {
		name: app.name,
		email: SITE.supportEmail,
		ios: SITE.minimumOS,
		android: SITE.minimumAndroid,
	};

	const substituteTokens = (node: unknown): unknown => {
		if (typeof node === "string") {
			return node.replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match);
		}
		if (Array.isArray(node)) return node.map(substituteTokens);
		if (node && typeof node === "object") {
			return Object.fromEntries(
				Object.entries(node).map(([key, item]) => [
					key,
					substituteTokens(item),
				]),
			);
		}
		return node;
	};

	return substituteTokens(value) as T;
}
