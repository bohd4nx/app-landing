import { SITE } from "@/lib/config/site";

export const absoluteUrl = (path: string) =>
	path.startsWith("http") ? path : `${SITE.url}${path}`;
