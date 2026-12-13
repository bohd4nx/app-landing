// Hash links start with "/" so they also work from the legal pages.
export const NAV_LINKS = [
	{ id: "features", href: "/#features" },
	{ id: "screenshots", href: "/#screenshots" },
	{ id: "pricing", href: "/#pricing" },
	{ id: "reviews", href: "/#reviews" },
	{ id: "faq", href: "/#faq" },
] as const;

export const LEGAL_PATHS = {
	privacy: "/privacy-policy/",
	terms: "/terms-of-service/",
} as const;

export type LegalSlug = keyof typeof LEGAL_PATHS;

export const LEGAL_LINKS = (Object.keys(LEGAL_PATHS) as LegalSlug[]).map(
	(id) => ({ id, href: LEGAL_PATHS[id] }),
);
