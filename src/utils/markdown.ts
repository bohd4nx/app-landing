import { marked } from "marked";
import { slugify } from "./slug";

export interface Heading {
	id: string;
	text: string;
	level: 2 | 3;
}

marked.use({
	gfm: true,
	breaks: false,
	renderer: {
		heading({ text, depth }: { text: string; depth: number }) {
			const id = slugify(text.replace(/<[^>]*>/g, ""));
			return `<h${depth} id="${id}">${text}</h${depth}>`;
		},
	},
});

export const renderMarkdown = (content: string) => marked.parse(content);

const HEADING = /^(#{2,3})\s+(.+)$/;

export const extractHeadings = (content: string): Heading[] =>
	content.split("\n").flatMap((line) => {
		const match = line.match(HEADING);
		if (!match) return [];
		const text = match[2].trim().replace(/\*\*?(.+?)\*\*?/g, "$1");
		return [{ id: slugify(text), text, level: match[1].length as 2 | 3 }];
	});
