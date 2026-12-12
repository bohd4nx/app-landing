import RatingStars from "@/components/RatingStars";
import type { ReviewCardProps } from "@/types";

const ReviewCard = ({ review }: ReviewCardProps) => (
	<figure className="card flex flex-col p-5">
		<div className="mb-4">
			<RatingStars rating={review.rating} />
		</div>
		<blockquote className="mb-6 flex-1 text-[15px] leading-relaxed text-ink-2">
			{review.text}
		</blockquote>
		<figcaption className="text-sm font-medium text-ink">
			{review.author}
		</figcaption>
	</figure>
);

export default ReviewCard;
