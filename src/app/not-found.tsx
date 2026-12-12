import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export const metadata: Metadata = {
	title: "Page not found",
	description: "This page doesn't exist or has been moved.",
};

export default function NotFound() {
	return (
		<main className="flex min-h-[calc(100svh-320px)] flex-col items-center justify-center text-center px-5 py-16 md:px-8">
			<p className="meta mb-4">404</p>
			<h1 className="mb-4 text-5xl font-medium tracking-[-0.035em] text-ink sm:text-6xl">
				Page not found
			</h1>
			<p className="mb-8 max-w-sm text-base leading-relaxed text-ink-2">
				This page doesn't exist or the link is broken. Check the URL or head
				back home.
			</p>
			<Link
				href="/"
				className="inline-flex h-11 items-center gap-2 rounded-control bg-accent px-5 text-sm font-medium text-accent-fg transition-opacity duration-150 hover:opacity-90"
			>
				<FiArrowLeft className="h-4 w-4" strokeWidth={1.5} />
				Back to home
			</Link>
		</main>
	);
}
