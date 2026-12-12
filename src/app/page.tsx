import AppHero from "@/components/AppHero";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import Screenshots from "@/components/Screenshots";
import {
	faqs,
	features,
	pricingTiers,
	reviews,
	screenshots,
	site,
} from "@/config";
import { fetchStoreData } from "@/fetchStoreData";

export default async function HomePage() {
	const storeData = await fetchStoreData();

	const app = {
		name: storeData.name ?? site.name,
		description: storeData.description ?? site.description,
		logo: storeData.logo ?? site.logo,
		storeLinks: storeData.storeLinks ?? site.storeLinks,
		rating: storeData.rating ?? site.rating,
		ageRating: storeData.ageRating ?? site.ageRating,
		version: storeData.version ?? site.version,
		minimumOS: storeData.minimumOS ?? site.minimumOS,
		releaseDate: storeData.releaseDate ?? site.releaseDate,
		screenshots: storeData.screenshots ?? screenshots,
	};

	const [heroScreenshot, ...gallery] = app.screenshots;

	return (
		<main className="px-5 md:px-8">
			<AppHero
				title={app.name}
				description={app.description}
				logo={app.logo}
				storeLinks={app.storeLinks}
				rating={app.rating}
				ageRating={app.ageRating}
				version={app.version}
				minimumOS={app.minimumOS}
				releaseDate={app.releaseDate}
				screenshot={heroScreenshot}
			/>
			<Screenshots images={gallery} />
			<Features items={features} />
			<Pricing tiers={pricingTiers} />
			<Reviews items={reviews} />
			<FAQ items={faqs} />
		</main>
	);
}
