import { getTranslations } from "next-intl/server";
import { RatingStars } from "@/components/ui/rating-stars";
import { Section } from "@/components/ui/section";
import { getReviews } from "@/lib/content";
import { ReviewCard } from "./ReviewCard";

export async function Reviews() {
	const [t, items] = await Promise.all([
		getTranslations("reviews"),
		getReviews(),
	]);
	const [featured, ...rest] = items;
	if (!featured) return null;

	return (
		<Section id="reviews" title={t("title")}>
			{featured && (
				<figure className="mb-10 border-b border-line pb-10">
					<blockquote className="mb-6 max-w-2xl text-2xl leading-snug tracking-tight text-ink md:text-3xl">
						{featured.text}
					</blockquote>
					<figcaption className="flex items-center gap-3 text-sm">
						<span className="font-medium text-ink">{featured.author}</span>
						<RatingStars rating={featured.rating} />
					</figcaption>
				</figure>
			)}

			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{rest.map((review) => (
					<ReviewCard key={review.author} review={review} />
				))}
			</div>
		</Section>
	);
}
