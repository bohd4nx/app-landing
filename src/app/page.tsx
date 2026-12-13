import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";
import { Reviews } from "@/components/landing/reviews";
import { Screenshots } from "@/components/landing/screenshots";
import { JsonLd } from "@/components/seo/json-ld";
import { getAppInfo } from "@/lib/app";
import { getFaqEntries } from "@/lib/content";
import {
	faqPageJsonLd,
	homeMetadata,
	softwareApplicationJsonLd,
	websiteJsonLd,
} from "@/lib/seo";

export const generateMetadata = homeMetadata;

export default async function HomePage() {
	const [app, faq] = await Promise.all([getAppInfo(), getFaqEntries()]);
	const [heroScreenshot, ...gallery] = app.screenshots;

	return (
		<main id="main" className="px-5 md:px-8">
			<JsonLd data={websiteJsonLd(app)} />
			<JsonLd data={softwareApplicationJsonLd(app)} />
			<JsonLd data={faqPageJsonLd(faq)} />
			<Hero app={app} screenshot={heroScreenshot} />
			{gallery.length > 0 && <Screenshots images={gallery} />}
			<Features />
			<Pricing />
			<Reviews />
			<Faq />
		</main>
	);
}
