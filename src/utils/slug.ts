// Shared by the markdown renderer and the table of contents, so a heading's id and the link to it agree.
export const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
		.replace(/(^-|-$)/g, "");
