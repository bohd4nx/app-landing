import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getLocale } from "next-intl/server";
import type { LegalSlug } from "@/lib/config/nav";
import { extractHeadings, renderMarkdown } from "@/utils/markdown";
import { fillPlaceholders } from "./placeholders";

// The title and the date live in messages/<locale>/legal.json; the file holds only the text.
export async function loadLegalDocument(slug: LegalSlug) {
	const locale = await getLocale();
	const body = await fillPlaceholders(
		await readFile(
			join(process.cwd(), "content", locale, `${slug}.md`),
			"utf-8",
		),
	);
	return {
		html: String(await renderMarkdown(body)),
		headings: extractHeadings(body),
	};
}
