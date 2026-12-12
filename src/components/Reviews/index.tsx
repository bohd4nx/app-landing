import { memo } from "react";
import RatingStars from "@/components/RatingStars";
import Section from "@/components/Section";
import type { ReviewsProps } from "@/types";
import ReviewCard from "./ReviewCard";

const Reviews = ({ items }: ReviewsProps) => {
	const [featured, ...rest] = items;

	return (
		<Section id="reviews" title="What people say">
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
};

export default memo(Reviews);
