import type { MarkdownLayoutProps } from "@/types";
import TableOfContents from "./TableOfContents";

const MarkdownLayout = ({
	htmlContent,
	rawContent,
	title,
	lastUpdated,
}: MarkdownLayoutProps) => (
	<div>
		{title && (
			<header className="mb-10 border-b border-line pb-8">
				<h1 className="mb-3 text-4xl font-medium tracking-[-0.035em] text-ink md:text-5xl">
					{title}
				</h1>
				{lastUpdated && <p className="meta">Last updated {lastUpdated}</p>}
			</header>
		)}

		<div className="flex gap-16">
			<article className="min-w-0 flex-1">
				<div
					className="prose"
					dangerouslySetInnerHTML={{ __html: htmlContent }}
				/>
			</article>

			<aside className="hidden w-64 shrink-0 xl:block">
				<TableOfContents content={rawContent} />
			</aside>
		</div>
	</div>
);

export default MarkdownLayout;
