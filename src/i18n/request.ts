import { getRequestConfig } from "next-intl/server";
import { DEFAULT_LOCALE } from "./config";
import { messages } from "./messages";

// One locale for now: a second one adds a `[locale]` segment and reads it here.
// UTC keeps dates identical between the static build and the browser.
export default getRequestConfig(async () => ({
	locale: DEFAULT_LOCALE,
	messages,
	timeZone: "UTC",
}));
