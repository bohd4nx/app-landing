import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/config";
import "./globals.css";

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: {
		default: site.name,
		template: `%s — ${site.name}`,
	},
	description: site.description,
	keywords: [...site.keywords],
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		url: site.url,
		siteName: site.name,
		title: site.name,
		description: site.description,
		images: [{ url: "/og.png", width: 1200, height: 630 }],
	},
	twitter: {
		card: "summary_large_image",
		title: site.name,
		description: site.description,
		images: ["/og.png"],
	},
	manifest: "/manifest.json",
	icons: {
		icon: [
			{ url: "/favicon.svg", type: "image/svg+xml" },
			{ url: "/favicon.ico", sizes: "48x48" },
			{ url: "/icon-192.png", sizes: "192x192", type: "image/png" },
		],
		apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
	},
	appleWebApp: {
		capable: true,
		title: site.name,
		statusBarStyle: "default",
	},
	formatDetection: { telephone: false },
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f7f6f3" },
		{ media: "(prefers-color-scheme: dark)", color: "#121211" },
	],
};

const themeScript = `(function(){
  var t=localStorage.getItem('theme');
  var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme:dark)').matches);
  var r=document.documentElement;
  r.classList.remove('light','dark');
  r.classList.add(d?'dark':'light');
})();`;

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			className={`${GeistSans.variable} ${GeistMono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<div className="relative mx-auto max-w-[1440px]">
					<div className="absolute right-5 top-5 z-10 md:right-8 md:top-6">
						<ThemeToggle />
					</div>
					{children}
					<Footer name={site.name} logo={site.logo} />
				</div>
				<BackToTop />
			</body>
		</html>
	);
}
