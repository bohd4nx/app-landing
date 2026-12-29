import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { BackToTop } from "@/components/layout/back-to-top";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { messages } from "@/i18n/messages";
import { COLORS } from "@/lib/brand/colors";
import { rootMetadata } from "@/lib/seo";
import { THEME_SCRIPT } from "@/utils/theme";
import "./globals.css";

export const generateMetadata = rootMetadata;

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	colorScheme: "light dark",
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: COLORS.bg },
		{ media: "(prefers-color-scheme: dark)", color: COLORS.bgDark },
	],
};

// Only what client components read; the rest of the messages stays on the server.
const clientMessages = {
	layout: messages.layout,
	screenshots: messages.screenshots,
	legal: messages.legal,
};

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const locale = await getLocale();

	return (
		<html
			lang={locale}
			className={`${GeistSans.variable} ${GeistMono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
			</head>
			<body>
				<NextIntlClientProvider locale={locale} messages={clientMessages}>
					<SkipLink />
					<div className="relative mx-auto max-w-[1440px]">
						<div className="absolute right-5 top-7 z-10 md:right-8 md:top-8 lg:top-6">
							<ThemeToggle />
						</div>
						{children}
						<SiteFooter />
					</div>
					<BackToTop />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
